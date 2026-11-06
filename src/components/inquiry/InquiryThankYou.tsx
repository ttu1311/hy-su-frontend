import { CircleCheck, Phone } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { BUSINESS } from '../../constants/business'
import type { Inquiry } from '../../types'
import { formatFullDate } from '../../utils/formatDate'
import { ZaloIcon } from '../ui/SocialIcons'

interface InquiryThankYouProps {
  inquiry: Inquiry
  onSendAnother: () => void
}

/** Màn hình cảm ơn sau khi gửi thành công, kèm tóm tắt thông tin đã gửi */
export function InquiryThankYou({ inquiry, onSendAnother }: InquiryThankYouProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  // Form vừa biến mất → đưa focus (và màn hình) về tiêu đề cảm ơn,
  // để người dùng bàn phím/trình đọc màn hình biết ngay là đã gửi xong.
  useEffect(() => {
    window.scrollTo(0, 0)
    headingRef.current?.focus()
  }, [])

  return (
    <div className="border-line rounded-3xl border bg-white p-6 shadow-sm md:p-10">
      <CircleCheck className="text-success size-12" aria-hidden="true" />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 text-2xl font-bold outline-none md:text-3xl"
      >
        Cảm ơn {inquiry.customerName}!
      </h2>
      <p className="text-muted mt-2 leading-relaxed">
        {BUSINESS.name} đã nhận được yêu cầu của bạn và sẽ gọi lại trong vòng 2 giờ làm việc (
        {BUSINESS.workingHours.map((wh) => `${wh.days}, ${wh.hours}`).join('; ')}). Cần gấp, bạn có
        thể gọi hoặc nhắn Zalo ngay.
      </p>

      <dl className="border-line bg-cream mt-6 grid gap-x-6 gap-y-3 rounded-2xl border p-5 text-sm sm:grid-cols-[10rem_1fr]">
        <SummaryRow label="Mã yêu cầu">
          <span className="font-mono">{inquiry.id.slice(0, 8).toUpperCase()}</span>
        </SummaryRow>
        <SummaryRow label="Họ tên">{inquiry.customerName}</SummaryRow>
        <SummaryRow label="Số điện thoại">{inquiry.phone}</SummaryRow>
        <SummaryRow label="Ngày cưới">
          {inquiry.weddingDate ? formatFullDate(inquiry.weddingDate) : 'Chưa chốt'}
        </SummaryRow>
        {inquiry.email && <SummaryRow label="Email">{inquiry.email}</SummaryRow>}
        <SummaryRow label="Dịch vụ quan tâm">
          {inquiry.serviceTitle ?? 'Tư vấn trọn gói'}
          {inquiry.packageName && ` – gói ${inquiry.packageName}`}
        </SummaryRow>
        {inquiry.note && (
          <SummaryRow label="Ghi chú">
            <span className="whitespace-pre-line">{inquiry.note}</span>
          </SummaryRow>
        )}
      </dl>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={BUSINESS.hotlineHref}
          className="bg-primary hover:bg-primary-dark inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold text-white"
        >
          <Phone className="size-4" aria-hidden="true" />
          Gọi {BUSINESS.hotline}
        </a>
        <a
          href={BUSINESS.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border-primary text-primary hover:bg-blush inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 font-semibold"
        >
          <ZaloIcon className="size-5" />
          Nhắn Zalo
        </a>
      </div>

      <div className="text-muted mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <Link to="/dich-vu" className="hover:text-primary underline underline-offset-4">
          Xem thêm dịch vụ
        </Link>
        <button
          type="button"
          onClick={onSendAnother}
          className="hover:text-primary underline underline-offset-4"
        >
          Gửi yêu cầu khác
        </button>
      </div>
    </div>
  )
}

function SummaryRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </>
  )
}
