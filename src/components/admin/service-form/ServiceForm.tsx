import { zodResolver } from '@hookform/resolvers/zod'
import { CircleAlert, LoaderCircle, RefreshCw, Save } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { Link } from 'react-router'
import { useToast } from '../../../hooks/useToast'
import { useUnsavedChangesWarning } from '../../../hooks/useUnsavedChangesWarning'
import type { Category, ServiceInput } from '../../../types'
import { slugify } from '../../../utils/slugify'
import {
  createServiceFormSchema,
  toServiceInput,
  type ServiceFormValues,
} from '../../../validation/serviceSchema'
import { ConfirmDialog } from '../../ui/ConfirmDialog'
import { Checkbox } from '../../ui/form/Checkbox'
import { Input, Select, Textarea } from '../../ui/form/controls'
import { FormField } from '../../ui/form/FormField'
import { FormSection } from './FormSection'
import { ImageUploader } from './ImageUploader'
import { PriceEditor } from './PriceEditor'

interface ServiceFormProps {
  mode: 'create' | 'edit'
  defaultValues: ServiceFormValues
  categories: Category[]
  /** Slug của các dịch vụ KHÁC – để báo trùng ngay khi gõ */
  takenSlugs: string[]
  cancelHref: string
  /** Lưu qua api; ném lỗi (ApiError) nếu không lưu được */
  onSave: (input: ServiceInput) => Promise<void>
  /** Gọi sau khi lưu thành công (VD: quay về danh sách) */
  onSaved: () => void
}

/** Lỗi api có mã (VD 'SLUG_TAKEN') – đọc mà không cần import class ApiError */
function errorCode(error: unknown): string | undefined {
  return typeof error === 'object' && error && 'code' in error ? String(error.code) : undefined
}

/**
 * Form dùng chung cho THÊM và SỬA dịch vụ. Các phần con (PriceEditor, ImageUploader…)
 * lấy form qua useFormContext() nhờ <FormProvider>, không phải truyền props qua nhiều tầng.
 */
export function ServiceForm({
  mode,
  defaultValues,
  categories,
  takenSlugs,
  cancelHref,
  onSave,
  onSaved,
}: ServiceFormProps) {
  // takenSlugs không đổi trong lúc mở form → tạo schema một lần
  const schema = useMemo(() => createServiceFormSchema({ takenSlugs }), [takenSlugs])
  const methods = useForm<ServiceFormValues>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: 'onTouched',
    shouldFocusError: false, // tự focus theo thứ tự trên màn hình – xem focusFirstError
  })
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    control,
    formState: { errors, isDirty, isSubmitting },
  } = methods

  const formRef = useRef<HTMLFormElement>(null)
  const toast = useToast()
  const [submitError, setSubmitError] = useState<string | null>(null)
  const { blocker, allowLeave } = useUnsavedChangesWarning(isDirty && !isSubmitting)

  // ---- Slug tự sinh từ tiêu đề, cho tới khi người dùng tự sửa ô slug ----
  // Khi SỬA dịch vụ: không tự đổi slug (đổi slug = đổi link khách đã lưu)
  const [slugEditedByHand, setSlugEditedByHand] = useState(mode === 'edit')
  const title = useWatch({ control, name: 'title' })
  useEffect(() => {
    if (!slugEditedByHand) setValue('slug', slugify(title), { shouldDirty: true })
  }, [title, slugEditedByHand, setValue])

  /** Gửi sai → focus ô lỗi đầu tiên THEO THỨ TỰ TRÊN MÀN HÌNH (chờ React vẽ xong lỗi) */
  function focusFirstError() {
    setTimeout(() => {
      const target = formRef.current?.querySelector<HTMLElement>(
        '[aria-invalid="true"], [data-invalid-group="true"]',
      )
      target?.focus()
      target?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }, 0)
  }

  async function onValid(values: ServiceFormValues) {
    setSubmitError(null)
    try {
      await onSave(toServiceInput(values))
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Không lưu được.'
      if (errorCode(error) === 'SLUG_TAKEN') {
        setError('slug', { message })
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

        <FormSection title="Thông tin cơ bản">
          <FormField label="Tên dịch vụ" required error={errors.title?.message}>
            {(f) => (
              <Input
                {...f}
                {...register('title')}
                placeholder="VD: Cổng hoa tươi tông hồng pastel"
              />
            )}
          </FormField>

          <FormField
            label="Đường dẫn (slug)"
            required
            hint={
              mode === 'edit'
                ? 'Đổi đường dẫn sẽ làm link cũ (đã gửi cho khách) không mở được nữa.'
                : 'Tự tạo từ tên dịch vụ; có thể sửa tay.'
            }
            error={errors.slug?.message}
          >
            {(f) => (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-muted text-sm">/dich-vu/</span>
                <Input
                  {...f}
                  {...register('slug', { onChange: () => setSlugEditedByHand(true) })}
                  className="min-w-0 flex-1 font-mono text-sm"
                  autoComplete="off"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSlugEditedByHand(false)
                    setValue('slug', slugify(methods.getValues('title')), {
                      shouldDirty: true,
                      shouldValidate: true,
                    })
                  }}
                  className="border-line hover:border-primary inline-flex min-h-11 items-center gap-1.5 rounded-full border bg-white px-3 text-sm"
                >
                  <RefreshCw className="size-4" aria-hidden="true" />
                  Tạo lại từ tên
                </button>
              </div>
            )}
          </FormField>

          <FormField label="Danh mục" required error={errors.categoryId?.message}>
            {(f) => (
              <Select {...f} {...register('categoryId')}>
                <option value="">— Chọn danh mục —</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </Select>
            )}
          </FormField>

          <FormField
            label="Mô tả ngắn"
            required
            hint="1–2 câu, hiện trên thẻ dịch vụ (tối đa 200 ký tự)."
            error={errors.shortDescription?.message}
          >
            {(f) => (
              <Textarea
                {...f}
                {...register('shortDescription')}
                rows={2}
                maxLength={200}
                className="min-h-20"
              />
            )}
          </FormField>

          <FormField
            label="Mô tả đầy đủ"
            required
            hint="Để một dòng trống giữa các đoạn."
            error={errors.description?.message}
          >
            {(f) => <Textarea {...f} {...register('description')} rows={8} maxLength={5000} />}
          </FormField>

          <FormField
            label="Thẻ (tag)"
            hint="Cách nhau bằng dấu phẩy. VD: hoa tươi, pastel"
            error={errors.tagsText?.message}
          >
            {(f) => <Input {...f} {...register('tagsText')} />}
          </FormField>
        </FormSection>

        <FormSection
          title="Giá"
          description="Giá hiện trên thẻ dịch vụ, trang chi tiết và bảng giá."
        >
          <PriceEditor />
        </FormSection>

        <FormSection
          title="Ảnh"
          description="Ảnh đầu tiên là ảnh bìa. Mỗi ảnh cần một câu mô tả ngắn (alt)."
        >
          <ImageUploader />
        </FormSection>

        <FormSection title="Hiển thị">
          <Checkbox {...register('visible')}>
            <strong>Hiển thị trên trang web</strong> – bỏ chọn để lưu nháp, khách chưa thấy.
          </Checkbox>
          <Checkbox {...register('featured')}>
            <strong>Nổi bật</strong> – hiện ở mục “Dịch vụ được yêu thích” trên trang chủ.
          </Checkbox>
        </FormSection>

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
              {isSubmitting ? 'Đang lưu…' : mode === 'create' ? 'Tạo dịch vụ' : 'Lưu thay đổi'}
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
