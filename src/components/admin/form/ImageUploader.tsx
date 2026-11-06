import clsx from 'clsx'
import { ArrowLeft, ArrowRight, ImagePlus, LoaderCircle, Star, Trash2 } from 'lucide-react'
import { useRef, useState, type DragEvent, type ReactNode } from 'react'
import { useFieldArray, useFormContext, useWatch } from 'react-hook-form'
import { adminApi } from '../../../services/api'
import { compressImage, estimateDataUrlBytes, formatBytes } from '../../../utils/imageCompression'
import { MAX_IMAGES, type TitleSlugImagesForm } from '../../../validation/sharedSchemas'
import { Input } from '../../ui/form/controls'
import { FieldError, FormField } from '../../ui/form/FormField'

/**
 * DÙNG CHUNG cho form dịch vụ và form album: chỉ cần form có ô `title` và mảng `images`
 * (kiểu TitleSlugImagesForm) – không phụ thuộc phần còn lại của form.
 *
 * Chọn ảnh (nhiều ảnh cùng lúc hoặc kéo-thả), nén từng ảnh rồi thêm vào form.
 * Ảnh đầu tiên là ẢNH BÌA (hiện trên thẻ dịch vụ/album). Danh sách ảnh dùng useFieldArray
 * giống danh sách gói giá: append (thêm), remove (xoá), move (đổi chỗ / đặt làm bìa).
 */
export function ImageUploader() {
  const {
    control,
    register,
    getValues,
    formState: { errors },
  } = useFormContext<TitleSlugImagesForm>()
  const { fields, append, remove, move } = useFieldArray({ control, name: 'images' })
  const images = useWatch({ control, name: 'images' })

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  // Dung lượng localStorage ĐÃ LƯU (ảnh mới thêm chưa tính tới khi bấm Lưu)
  const [usage] = useState(() => adminApi.getStorageUsage())

  const imagesBytes = images.reduce((sum, image) => sum + estimateDataUrlBytes(image.url), 0)
  const usedPercent = Math.min(100, Math.round((usage.usedChars / usage.quotaChars) * 100))
  const listError = errors.images?.root?.message ?? errors.images?.message

  async function addFiles(fileList: FileList | File[]) {
    const files = [...fileList]
    if (files.length === 0) return
    const startCount = getValues('images').length
    const remaining = MAX_IMAGES - startCount
    if (remaining <= 0) {
      setNotice(`Đã đủ ${MAX_IMAGES} ảnh. Xoá bớt ảnh để thêm ảnh khác.`)
      return
    }

    const accepted = files.slice(0, remaining)
    const problems: string[] = []
    if (files.length > remaining) {
      problems.push(
        `Chỉ thêm được ${remaining} ảnh nữa (tối đa ${MAX_IMAGES}), ${files.length - remaining} ảnh bị bỏ qua.`,
      )
    }

    const title = getValues('title').trim() || 'Ảnh'
    let added = 0
    let processed = 0
    setNotice(null)
    setProgress({ done: 0, total: accepted.length })
    // Nén LẦN LƯỢT từng ảnh (không làm cùng lúc) để máy yếu không bị đơ
    for (const file of accepted) {
      try {
        const compressed = await compressImage(file)
        added += 1
        append(
          { url: compressed.dataUrl, alt: `${title} – ảnh ${startCount + added}` },
          { shouldFocus: false },
        )
      } catch (error) {
        problems.push(error instanceof Error ? error.message : `Không xử lý được “${file.name}”.`)
      }
      processed += 1
      setProgress({ done: processed, total: accepted.length })
    }
    setProgress(null)
    setNotice(problems.length > 0 ? problems.join(' ') : null)
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setDragOver(false)
    void addFiles(event.dataTransfer.files)
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={(event) => {
          event.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        data-invalid-group={listError ? 'true' : undefined}
        tabIndex={listError ? -1 : undefined}
        className={clsx(
          'flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed p-6 text-center transition-colors',
          dragOver ? 'border-primary bg-blush/40' : listError ? 'border-danger/50' : 'border-line',
        )}
      >
        <ImagePlus className="text-gold size-10" aria-hidden="true" />
        <p className="text-sm">
          Kéo-thả ảnh vào đây, hoặc
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={progress !== null || fields.length >= MAX_IMAGES}
            className="text-primary ml-1 font-semibold underline underline-offset-4 disabled:opacity-50"
          >
            chọn ảnh từ máy
          </button>
        </p>
        <p className="text-muted text-xs">
          Tối đa {MAX_IMAGES} ảnh ({fields.length}/{MAX_IMAGES}). Ảnh tự thu nhỏ về 1200px và nén
          trước khi lưu.
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(event) => {
            if (event.target.files) void addFiles(event.target.files)
            event.target.value = '' // chọn lại đúng file đó lần nữa vẫn nhận
          }}
        />
        {progress && (
          <p
            role="status"
            className="text-primary inline-flex items-center gap-2 text-sm font-medium"
          >
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            Đang nén ảnh {Math.min(progress.done + 1, progress.total)}/{progress.total}…
          </p>
        )}
      </div>

      <FieldError message={listError} />
      {notice && (
        <p role="alert" className="border-gold/50 bg-cream rounded-xl border p-3 text-sm">
          {notice}
        </p>
      )}

      {fields.length > 0 && (
        <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {fields.map((field, index) => {
            const bytes = estimateDataUrlBytes(field.url)
            return (
              <li
                key={field.id}
                className="border-line overflow-hidden rounded-2xl border bg-white"
              >
                <div className="relative aspect-[4/3]">
                  <img src={field.url} alt="" className="size-full object-cover" />
                  {index === 0 && (
                    <span className="bg-primary absolute top-2 left-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-white">
                      <Star className="size-3.5 fill-current" aria-hidden="true" />
                      Ảnh bìa
                    </span>
                  )}
                  <span className="bg-ink/70 absolute right-2 bottom-2 rounded-full px-2 py-0.5 text-xs text-white">
                    {bytes > 0 ? formatBytes(bytes) : 'ảnh mẫu trên mạng'}
                  </span>
                </div>

                <div className="space-y-3 p-3">
                  <FormField
                    label={`Mô tả ảnh ${index + 1} (alt)`}
                    required
                    error={errors.images?.[index]?.alt?.message}
                  >
                    {(f) => (
                      <Input
                        {...f}
                        {...register(`images.${index}.alt`)}
                        className="min-h-10 text-sm"
                        maxLength={150}
                      />
                    )}
                  </FormField>
                  <div className="flex flex-wrap gap-1.5">
                    {index > 0 && (
                      <SmallButton
                        onClick={() => move(index, 0)}
                        label={`Đặt ảnh ${index + 1} làm ảnh bìa`}
                      >
                        <Star className="size-4" aria-hidden="true" />
                        Làm ảnh bìa
                      </SmallButton>
                    )}
                    <SmallButton
                      onClick={() => move(index, index - 1)}
                      disabled={index === 0}
                      label={`Đưa ảnh ${index + 1} lên trước`}
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" />
                    </SmallButton>
                    <SmallButton
                      onClick={() => move(index, index + 1)}
                      disabled={index === fields.length - 1}
                      label={`Đưa ảnh ${index + 1} ra sau`}
                    >
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </SmallButton>
                    <SmallButton
                      onClick={() => remove(index)}
                      label={`Xoá ảnh ${index + 1}`}
                      danger
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      Xoá
                    </SmallButton>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}

      {/* Dung lượng: localStorage chỉ khoảng 5MB cho cả trang web */}
      <div className="text-muted text-xs">
        <div
          className="bg-line h-2 overflow-hidden rounded-full"
          role="progressbar"
          aria-label="Bộ nhớ trình duyệt đã dùng"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={usedPercent}
        >
          <div
            className={clsx('h-full', usedPercent > 85 ? 'bg-danger' : 'bg-gold')}
            style={{ width: `${usedPercent}%` }}
          />
        </div>
        <p className="mt-1.5">
          Bộ nhớ trình duyệt đã dùng (dữ liệu đã lưu): {formatBytes(usage.usedChars)} – đa số trình
          duyệt cho khoảng {formatBytes(usage.quotaChars)} mỗi trang web. Ảnh của dịch vụ này (đã
          nén): {formatBytes(imagesBytes)}.
        </p>
      </div>
    </div>
  )
}

function SmallButton({
  onClick,
  label,
  disabled,
  danger,
  children,
}: {
  onClick: () => void
  label: string
  disabled?: boolean
  danger?: boolean
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={clsx(
        'inline-flex min-h-9 items-center gap-1 rounded-full border px-2.5 text-xs font-medium disabled:opacity-40',
        danger
          ? 'border-danger/40 text-danger hover:bg-danger/5'
          : 'border-line hover:border-primary',
      )}
    >
      {children}
    </button>
  )
}
