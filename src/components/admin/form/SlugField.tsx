import { RefreshCw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { slugify } from '../../../utils/slugify'
import type { TitleSlugImagesForm } from '../../../validation/sharedSchemas'
import { Input } from '../../ui/form/controls'
import { FormField } from '../../ui/form/FormField'

interface SlugFieldProps {
  mode: 'create' | 'edit'
  /** Phần đường dẫn đứng trước slug, VD '/dich-vu/' hoặc '/album/' */
  pathPrefix: string
}

/**
 * Ô "Đường dẫn (slug)" DÙNG CHUNG cho form dịch vụ và album:
 *  - Thêm mới: tự sinh từ ô `title` mỗi khi gõ tiêu đề, cho tới khi người dùng tự sửa ô slug.
 *  - Sửa: KHÔNG tự đổi (đổi slug = link cũ đã gửi khách sẽ hỏng), có nút "Tạo lại từ tên".
 * Kiểm tra trùng/định dạng nằm trong schema (slugSchema), ô này chỉ lo phần nhập.
 */
export function SlugField({ mode, pathPrefix }: SlugFieldProps) {
  const {
    register,
    setValue,
    getValues,
    control,
    formState: { errors },
  } = useFormContext<TitleSlugImagesForm>()

  const [editedByHand, setEditedByHand] = useState(mode === 'edit')
  const title = useWatch({ control, name: 'title' })

  useEffect(() => {
    if (!editedByHand) setValue('slug', slugify(title), { shouldDirty: true })
  }, [title, editedByHand, setValue])

  return (
    <FormField
      label="Đường dẫn (slug)"
      required
      hint={
        mode === 'edit'
          ? 'Đổi đường dẫn sẽ làm link cũ (đã gửi cho khách) không mở được nữa.'
          : 'Tự tạo từ tên; có thể sửa tay.'
      }
      error={errors.slug?.message}
    >
      {(field) => (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-muted text-sm">{pathPrefix}</span>
          <Input
            {...field}
            {...register('slug', { onChange: () => setEditedByHand(true) })}
            className="min-w-0 flex-1 font-mono text-sm"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={() => {
              setEditedByHand(false)
              setValue('slug', slugify(getValues('title')), {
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
  )
}
