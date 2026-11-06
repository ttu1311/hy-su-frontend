import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import type { Category, ServiceInput } from '../../../types'
import {
  createServiceFormSchema,
  toServiceInput,
  type ServiceFormValues,
} from '../../../validation/serviceSchema'
import { Checkbox } from '../../ui/form/Checkbox'
import { Input, Textarea } from '../../ui/form/controls'
import { FormField } from '../../ui/form/FormField'
import { AdminEditorForm } from '../form/AdminEditorForm'
import { CategorySelect } from '../form/CategorySelect'
import { FormSection } from '../form/FormSection'
import { ImageUploader } from '../form/ImageUploader'
import { SlugField } from '../form/SlugField'
import { PriceEditor } from './PriceEditor'

interface ServiceFormProps {
  mode: 'create' | 'edit'
  defaultValues: ServiceFormValues
  categories: Category[]
  /** Slug của các dịch vụ KHÁC – để báo trùng ngay khi gõ */
  takenSlugs: string[]
  cancelHref: string
  onSave: (input: ServiceInput) => Promise<void>
  onSaved: () => void
}

/**
 * Form thêm/sửa dịch vụ. Phần "khung" (lưu, báo lỗi, hỏi khi rời trang) nằm ở AdminEditorForm;
 * ô slug, danh mục, ảnh là component dùng chung với form album. Ở đây chỉ còn các ô riêng
 * của dịch vụ: mô tả, tag, GIÁ (PriceEditor) và "nổi bật".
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
    shouldFocusError: false, // AdminEditorForm tự focus theo thứ tự trên màn hình
  })
  const {
    register,
    formState: { errors },
  } = methods

  return (
    <AdminEditorForm
      methods={methods}
      mode={mode}
      createLabel="Tạo dịch vụ"
      cancelHref={cancelHref}
      onSave={(values) => onSave(toServiceInput(values))}
      onSaved={onSaved}
    >
      <FormSection title="Thông tin cơ bản">
        <FormField label="Tên dịch vụ" required error={errors.title?.message}>
          {(f) => (
            <Input {...f} {...register('title')} placeholder="VD: Cổng hoa tươi tông hồng pastel" />
          )}
        </FormField>
        <SlugField mode={mode} pathPrefix="/dich-vu/" />
        <CategorySelect categories={categories} required />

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

      <FormSection title="Giá" description="Giá hiện trên thẻ dịch vụ, trang chi tiết và bảng giá.">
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
    </AdminEditorForm>
  )
}
