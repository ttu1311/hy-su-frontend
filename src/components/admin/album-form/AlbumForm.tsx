import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import type { AlbumInput, Category } from '../../../types'
import {
  createAlbumFormSchema,
  toAlbumInput,
  type AlbumFormValues,
} from '../../../validation/albumSchema'
import { todayIsoDate } from '../../../validation/inquirySchema'
import { Checkbox } from '../../ui/form/Checkbox'
import { Input, Textarea } from '../../ui/form/controls'
import { FormField } from '../../ui/form/FormField'
import { AdminEditorForm } from '../form/AdminEditorForm'
import { CategorySelect } from '../form/CategorySelect'
import { FormSection } from '../form/FormSection'
import { ImageUploader } from '../form/ImageUploader'
import { SlugField } from '../form/SlugField'

interface AlbumFormProps {
  mode: 'create' | 'edit'
  defaultValues: AlbumFormValues
  categories: Category[]
  /** Slug của các album KHÁC – để báo trùng ngay khi gõ */
  takenSlugs: string[]
  cancelHref: string
  onSave: (input: AlbumInput) => Promise<void>
  onSaved: () => void
}

/**
 * Form thêm/sửa album – dựng gần như hoàn toàn từ phần dùng chung với form dịch vụ:
 * AdminEditorForm (khung lưu/lỗi/rời trang), SlugField, CategorySelect, ImageUploader, FormSection.
 * Phần riêng chỉ là vài ô: địa điểm, tháng diễn ra, mô tả.
 */
export function AlbumForm({
  mode,
  defaultValues,
  categories,
  takenSlugs,
  cancelHref,
  onSave,
  onSaved,
}: AlbumFormProps) {
  const schema = useMemo(() => createAlbumFormSchema({ takenSlugs }), [takenSlugs])
  const methods = useForm<AlbumFormValues>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: 'onTouched',
    shouldFocusError: false,
  })
  const {
    register,
    formState: { errors },
  } = methods

  return (
    <AdminEditorForm
      methods={methods}
      mode={mode}
      createLabel="Tạo album"
      cancelHref={cancelHref}
      onSave={(values) => onSave(toAlbumInput(values))}
      onSaved={onSaved}
    >
      <FormSection title="Thông tin album">
        <FormField label="Tên album" required error={errors.title?.message}>
          {(f) => (
            <Input {...f} {...register('title')} placeholder="VD: Lễ ăn hỏi tông đỏ truyền thống" />
          )}
        </FormField>
        <SlugField mode={mode} pathPrefix="/album/" />
        <CategorySelect
          categories={categories}
          label="Dịch vụ liên quan"
          hint="Trang album sẽ có nút “Xem dịch vụ …” dẫn tới danh mục này."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Địa điểm" error={errors.location?.message}>
            {(f) => <Input {...f} {...register('location')} placeholder="VD: Cầu Giấy, Hà Nội" />}
          </FormField>
          <FormField
            label="Thời gian diễn ra"
            hint="Chọn tháng/năm."
            error={errors.eventMonth?.message}
          >
            {(f) => (
              <Input
                {...f}
                {...register('eventMonth')}
                type="month"
                // Không cho chọn tháng tương lai ngay trên ô chọn (schema vẫn kiểm tra lại)
                max={todayIsoDate().slice(0, 7)}
              />
            )}
          </FormField>
        </div>

        <FormField
          label="Mô tả"
          hint="Vài câu về lễ cưới: phong cách, màu sắc, hạng mục đã làm…"
          error={errors.description?.message}
        >
          {(f) => <Textarea {...f} {...register('description')} rows={4} maxLength={2000} />}
        </FormField>
      </FormSection>

      <FormSection
        title="Ảnh"
        description="Ảnh đầu tiên là ảnh bìa (hiện ở lưới album). Mỗi ảnh cần một câu mô tả ngắn (alt)."
      >
        <ImageUploader />
      </FormSection>

      <FormSection title="Hiển thị">
        <Checkbox {...register('visible')}>
          <strong>Hiển thị trên trang web</strong> – bỏ chọn để lưu nháp, khách chưa thấy.
        </Checkbox>
      </FormSection>
    </AdminEditorForm>
  )
}
