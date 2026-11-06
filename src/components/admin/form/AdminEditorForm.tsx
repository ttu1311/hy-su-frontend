import { CircleAlert, LoaderCircle, Save } from 'lucide-react'
import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { FormProvider, type FieldValues, type Path, type UseFormReturn } from 'react-hook-form'
import { Link } from 'react-router'
import { useToast } from '../../../hooks/useToast'
import { useUnsavedChangesWarning } from '../../../hooks/useUnsavedChangesWarning'
import { ConfirmDialog } from '../../ui/ConfirmDialog'

interface AdminEditorFormProps<T extends FieldValues> {
  /** Kết quả useForm() của form cụ thể (dịch vụ, album…) */
  methods: UseFormReturn<T>
  mode: 'create' | 'edit'
  /** Chữ trên nút lưu khi thêm mới, VD "Tạo dịch vụ" */
  createLabel: string
  cancelHref: string
  /** Lưu qua api; ném lỗi (ApiError) nếu không lưu được */
  onSave: (values: T) => Promise<void>
  /** Gọi sau khi lưu thành công (VD: quay về danh sách) */
  onSaved: () => void
  children: ReactNode
}

/** Lỗi api có mã (VD 'SLUG_TAKEN') – đọc mà không cần import class ApiError */
function errorCode(error: unknown): string | undefined {
  return typeof error === 'object' && error && 'code' in error ? String(error.code) : undefined
}

/**
 * "Khung" DÙNG CHUNG cho mọi form thêm/sửa trong khu quản trị (dịch vụ, album…).
 * Form cụ thể chỉ cần tạo useForm + truyền các ô nhập vào `children`; khung lo phần lặp lại:
 *  - <FormProvider> để các ô con dùng useFormContext()
 *  - Gửi sai → tóm tắt số lỗi + focus ô lỗi đầu tiên theo thứ tự trên màn hình
 *  - Lỗi khi lưu: slug trùng → báo ở ô slug; lỗi khác (VD bộ nhớ đầy) → dòng lỗi + toast
 *  - Thanh nút Huỷ/Lưu dính dưới đáy, dòng "Có thay đổi chưa lưu"
 *  - Hỏi lại khi rời trang mà chưa lưu
 */
export function AdminEditorForm<T extends FieldValues>({
  methods,
  mode,
  createLabel,
  cancelHref,
  onSave,
  onSaved,
  children,
}: AdminEditorFormProps<T>) {
  const {
    handleSubmit,
    setError,
    formState: { errors, isDirty, isSubmitting },
  } = methods
  const formRef = useRef<HTMLFormElement>(null)
  const toast = useToast()
  const [submitError, setSubmitError] = useState<string | null>(null)
  const { blocker, allowLeave } = useUnsavedChangesWarning(isDirty && !isSubmitting)

  /** Focus ô lỗi đầu tiên THEO THỨ TỰ TRÊN MÀN HÌNH (chờ React vẽ xong lỗi) */
  function focusFirstError() {
    setTimeout(() => {
      const target = formRef.current?.querySelector<HTMLElement>(
        '[aria-invalid="true"], [data-invalid-group="true"]',
      )
      target?.focus()
      target?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }, 0)
  }

  async function onValid(values: T) {
    setSubmitError(null)
    try {
      await onSave(values)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Không lưu được.'
      if (errorCode(error) === 'SLUG_TAKEN') {
        setError('slug' as Path<T>, { message })
        focusFirstError()
      } else {
        setSubmitError(message)
        // Dòng lỗi nằm cuối form, có thể đang khuất → báo thêm bằng toast
        toast({ type: 'error', title: 'Chưa lưu được', message })
      }
      return // lưu lỗi → ở lại trang, vẫn giữ cảnh báo rời trang
    }
    allowLeave() // đã lưu → chuyển trang không cần hỏi "rời trang?"
    onSaved()
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    void handleSubmit(onValid, focusFirstError)(event)
  }

  const errorCount = Object.keys(errors).length

  return (
    <FormProvider {...methods}>
      <form ref={formRef} onSubmit={handleFormSubmit} noValidate className="space-y-6 pb-24">
        {errorCount > 0 && (
          <p
            role="alert"
            className="border-danger/30 bg-danger/5 text-danger flex items-start gap-2 rounded-xl border p-3 text-sm"
          >
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Còn {errorCount} mục chưa hợp lệ, vui lòng kiểm tra các ô báo đỏ.
          </p>
        )}

        {children}

        {submitError && (
          <p
            role="alert"
            className="border-danger/30 bg-danger/5 text-danger rounded-xl border p-3 text-sm"
          >
            {submitError}
          </p>
        )}

        {/* Thanh nút dính dưới đáy – luôn thấy nút Lưu dù form dài */}
        <div className="border-line bg-cream/95 fixed inset-x-0 bottom-0 z-20 border-t px-4 py-3 backdrop-blur lg:left-[17.5rem]">
          <div className="flex flex-wrap items-center justify-end gap-3">
            {isDirty && (
              <span className="text-muted mr-auto text-sm" aria-live="polite">
                Có thay đổi chưa lưu
              </span>
            )}
            <Link
              to={cancelHref}
              className="border-line hover:border-primary inline-flex min-h-11 items-center rounded-full border bg-white px-5 font-semibold"
            >
              Huỷ
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary hover:bg-primary-dark inline-flex min-h-11 items-center gap-2 rounded-full px-6 font-semibold text-white disabled:opacity-70"
            >
              {isSubmitting ? (
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="size-4" aria-hidden="true" />
              )}
              {isSubmitting ? 'Đang lưu…' : mode === 'create' ? createLabel : 'Lưu thay đổi'}
            </button>
          </div>
        </div>
      </form>

      <ConfirmDialog
        open={blocker.state === 'blocked'}
        title="Rời trang khi chưa lưu?"
        confirmLabel="Rời trang"
        tone="danger"
        onConfirm={() => blocker.proceed?.()}
        onCancel={() => blocker.reset?.()}
      >
        Các thay đổi bạn vừa nhập sẽ mất.
      </ConfirmDialog>
    </FormProvider>
  )
}
