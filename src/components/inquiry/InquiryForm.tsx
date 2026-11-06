import { zodResolver } from '@hookform/resolvers/zod'
import { CircleAlert, LoaderCircle, Send } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useForm, useWatch, type FieldErrors } from 'react-hook-form'
import { Link } from 'react-router'
import { BUSINESS } from '../../constants/business'
import { useToast } from '../../hooks/useToast'
import { api } from '../../services/api'
import type { Inquiry, InquiryInput, PricePackage, PriceListSection } from '../../types'
import {
  EMPTY_INQUIRY_FORM,
  inquirySchema,
  normalizePhone,
  todayIsoDate,
  type InquiryFormValues,
} from '../../validation/inquirySchema'
import { PriceDisplay } from '../service/PriceDisplay'
import { Checkbox } from '../ui/form/Checkbox'
import { Input, Select, Textarea } from '../ui/form/controls'
import { FormField } from '../ui/form/FormField'

interface InquiryFormProps {
  /** Danh sách dịch vụ theo danh mục (dùng lại dữ liệu của trang Bảng giá); undefined = đang tải */
  sections?: PriceListSection[]
  /** Lấy từ URL ?dich-vu=…&goi=… để điền sẵn */
  initialServiceSlug?: string
  initialPackageId?: string
  onSubmitted: (inquiry: Inquiry) => void
}

/** Thứ tự các ô từ trên xuống – để focus đúng ô lỗi đầu tiên */
const FIELD_ORDER = Object.keys(EMPTY_INQUIRY_FORM) as (keyof InquiryFormValues)[]

// Mảng rỗng dùng chung (không tạo mảng mới mỗi lần render → effect bên dưới không chạy thừa)
const NO_PACKAGES: PricePackage[] = []

/** Chuyển dữ liệu form (chuỗi rỗng = không nhập) thành dữ liệu gửi api */
function toInquiryInput(values: InquiryFormValues): InquiryInput {
  return {
    customerName: values.customerName,
    phone: normalizePhone(values.phone),
    email: values.email || undefined,
    weddingDate: values.weddingDate || undefined,
    serviceId: values.serviceId || undefined,
    packageId: values.packageId || undefined,
    note: values.note,
    consent: true, // schema đã bắt buộc tick nên tới đây chắc chắn là true
  }
}

export function InquiryForm({
  sections,
  initialServiceSlug,
  initialPackageId,
  onSubmitted,
}: InquiryFormProps) {
  const toast = useToast()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    control,
    setValue,
    getValues,
    setFocus,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: EMPTY_INQUIRY_FORM,
    // Kiểm tra khi rời khỏi ô (blur); sau lần đầu thì kiểm tra lại mỗi lần gõ
    mode: 'onTouched',
    // Tự focus ô lỗi trong onInvalid bên dưới (theo đúng thứ tự trên form)
    shouldFocusError: false,
  })

  const services = useMemo(() => sections?.flatMap((s) => s.services) ?? [], [sections])
  const serviceId = useWatch({ control, name: 'serviceId' })
  const selectedService = services.find((s) => s.id === serviceId)
  const packages =
    selectedService?.price.type === 'packages' ? selectedService.price.packages : NO_PACKAGES

  // Điền sẵn dịch vụ/gói từ URL – chỉ làm MỘT lần, khi danh sách dịch vụ vừa tải xong
  const prefilled = useRef(false)
  useEffect(() => {
    if (prefilled.current || services.length === 0) return
    prefilled.current = true
    const service = services.find((s) => s.slug === initialServiceSlug)
    if (!service || getValues('serviceId')) return
    setValue('serviceId', service.id)
    if (
      service.price.type === 'packages' &&
      service.price.packages.some((p) => p.id === initialPackageId)
    ) {
      setValue('packageId', initialPackageId ?? '')
    }
  }, [services, initialServiceSlug, initialPackageId, getValues, setValue])

  // Đổi dịch vụ → bỏ gói cũ nếu gói đó không thuộc dịch vụ mới
  useEffect(() => {
    const packageId = getValues('packageId')
    if (packageId && !packages.some((p) => p.id === packageId)) setValue('packageId', '')
  }, [packages, getValues, setValue])

  /*
   * Chặn gửi 2 lần. Nút bị khoá khi isSubmitting, nhưng 2 cú bấm thật nhanh có thể lọt qua
   * trước khi React kịp vẽ lại. Cờ ref đổi NGAY lập tức (không chờ render), và chặn từ trước
   * bước kiểm tra – để lần bấm thứ 2 không chạy handleSubmit (nếu chạy, nó sẽ làm
   * isSubmitting về false trong khi lần 1 vẫn đang gửi → nút mở khoá sớm).
   */
  const submittingRef = useRef(false)

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submittingRef.current) return
    submittingRef.current = true
    // handleSubmit: chạy zod kiểm tra → hợp lệ thì gọi onValid, sai thì gọi onInvalid
    void handleSubmit(
      onValid,
      onInvalid,
    )(event).finally(() => {
      submittingRef.current = false
    })
  }

  async function onValid(values: InquiryFormValues) {
    setSubmitError(null)
    try {
      const inquiry = await api.submitInquiry(toInquiryInput(values))
      toast({ type: 'success', title: 'Đã gửi yêu cầu tư vấn' })
      onSubmitted(inquiry)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Vui lòng thử lại.'
      setSubmitError(message)
      toast({ type: 'error', title: 'Gửi không thành công', message })
    }
  }

  /** Gửi sai → focus vào ô lỗi ĐẦU TIÊN theo thứ tự hiện trên form (từ trên xuống) */
  function onInvalid(fieldErrors: FieldErrors<InquiryFormValues>) {
    const firstInvalid = FIELD_ORDER.find((name) => fieldErrors[name])
    if (firstInvalid) setFocus(firstInvalid)
  }

  const errorCount = Object.keys(errors).length

  return (
    <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
      {/* noValidate: tắt bong bóng báo lỗi mặc định của trình duyệt, dùng thông báo tiếng Việt của ta */}
      <p className="text-muted text-sm">
        Ô có dấu <span className="text-danger">*</span> là bắt buộc.
      </p>

      {submitCount > 0 && errorCount > 0 && (
        <p
          role="alert"
          className="border-danger/30 bg-danger/5 text-danger flex items-start gap-2 rounded-xl border p-3 text-sm"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Có {errorCount} ô chưa hợp lệ, vui lòng kiểm tra lại.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Họ và tên" required error={errors.customerName?.message}>
          {(field) => (
            <Input
              {...field}
              {...register('customerName')}
              autoComplete="name"
              placeholder="VD: Nguyễn Thu Trang"
            />
          )}
        </FormField>

        <FormField label="Số điện thoại" required error={errors.phone?.message}>
          {(field) => (
            <Input
              {...field}
              {...register('phone')}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="VD: 0912 345 678"
            />
          )}
        </FormField>

        <FormField
          label="Ngày cưới dự kiến"
          hint="Có thể để trống nếu chưa chốt ngày."
          error={errors.weddingDate?.message}
        >
          {(field) => (
            <Input {...field} {...register('weddingDate')} type="date" min={todayIsoDate()} />
          )}
        </FormField>

        <FormField label="Email" error={errors.email?.message}>
          {(field) => (
            <Input
              {...field}
              {...register('email')}
              type="email"
              autoComplete="email"
              placeholder="VD: ten@gmail.com"
            />
          )}
        </FormField>
      </div>

      <FormField
        label="Dịch vụ quan tâm"
        hint={sections ? undefined : 'Đang tải danh sách dịch vụ…'}
        error={errors.serviceId?.message}
      >
        {(field) => (
          <Select {...field} {...register('serviceId')}>
            <option value="">— Chưa chọn / cần tư vấn trọn gói —</option>
            {/* <optgroup>: nhóm dịch vụ theo danh mục ngay trong ô chọn */}
            {sections?.map(({ category, services: list }) => (
              <optgroup key={category.id} label={category.name}>
                {list.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </Select>
        )}
      </FormField>

      {selectedService && (
        <div className="bg-blush/40 -mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm">
          <PriceDisplay price={selectedService.price} />
          <Link
            to={`/dich-vu/${selectedService.slug}`}
            className="text-primary font-semibold hover:underline"
          >
            Xem chi tiết
          </Link>
        </div>
      )}

      {packages.length > 0 && (
        <FormField label="Gói quan tâm" error={errors.packageId?.message}>
          {(field) => (
            <Select {...field} {...register('packageId')}>
              <option value="">— Chưa chọn gói —</option>
              {packages.map((pkg) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.name}
                </option>
              ))}
            </Select>
          )}
        </FormField>
      )}

      <FormField
        label="Ghi chú"
        hint="Nơi tổ chức, số khách, ngân sách, phong cách bạn thích…"
        error={errors.note?.message}
      >
        {(field) => <Textarea {...field} {...register('note')} rows={4} maxLength={1000} />}
      </FormField>

      <Checkbox {...register('consent')} error={errors.consent?.message}>
        Tôi đồng ý để {BUSINESS.name} liên hệ lại qua điện thoại/Zalo để tư vấn. Thông tin chỉ dùng
        cho mục đích này. <span className="text-danger">*</span>
      </Checkbox>

      {submitError && (
        <p
          role="alert"
          className="border-danger/30 bg-danger/5 text-danger rounded-xl border p-3 text-sm"
        >
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-primary hover:bg-primary-dark inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-8 font-semibold text-white transition-colors disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            Đang gửi…
          </>
        ) : (
          <>
            <Send className="size-5" aria-hidden="true" />
            Gửi yêu cầu tư vấn
          </>
        )}
      </button>
    </form>
  )
}
