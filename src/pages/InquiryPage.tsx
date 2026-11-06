import { ClipboardCheck, HandCoins, Phone, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { ContactInfo } from '../components/business/ContactInfo'
import { InquiryForm } from '../components/inquiry/InquiryForm'
import { InquiryThankYou } from '../components/inquiry/InquiryThankYou'
import { PageHeader } from '../components/ui/PageHeader'
import { ZaloIcon } from '../components/ui/SocialIcons'
import { BUSINESS } from '../constants/business'
import { useAsync } from '../hooks/useAsync'
import { api } from '../services/api'
import type { Inquiry } from '../types'

/** Tham số trên URL do trang chi tiết dịch vụ gửi sang: /tu-van?dich-vu=<slug>&goi=<id> */
const PARAMS = { service: 'dich-vu', package: 'goi' } as const

const PROMISES = [
  { icon: ClipboardCheck, text: 'Khảo sát tận nơi, tư vấn hoàn toàn miễn phí' },
  { icon: HandCoins, text: 'Báo giá chi tiết từng hạng mục trước khi ký' },
  { icon: ShieldCheck, text: 'Thông tin của bạn chỉ dùng để liên hệ tư vấn' },
]

/** /tu-van – form nhận tư vấn */
export function InquiryPage() {
  const [searchParams] = useSearchParams()
  // Dùng lại api bảng giá: danh sách dịch vụ đã gom theo danh mục, đúng thứ cần cho ô chọn
  const priceList = useAsync(() => api.getPriceList(), [])
  const [submitted, setSubmitted] = useState<Inquiry | null>(null)
  // Đổi key → React dựng form mới tinh (xoá sạch dữ liệu cũ) khi bấm "Gửi yêu cầu khác"
  const [formKey, setFormKey] = useState(0)

  return (
    <>
      <title>{`Nhận tư vấn miễn phí – ${BUSINESS.name}`}</title>
      <meta
        name="description"
        content={`Để lại thông tin, ${BUSINESS.name} sẽ gọi lại tư vấn và báo giá dịch vụ cưới hỏi miễn phí.`}
      />

      <PageHeader
        breadcrumb={[{ label: 'Trang chủ', to: '/' }, { label: 'Tư vấn' }]}
        title="Nhận tư vấn miễn phí"
        description="Để lại thông tin, chúng tôi sẽ gọi lại trong vòng 2 giờ làm việc để tư vấn và báo giá."
      />

      <div className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_22rem] lg:gap-12">
        <div>
          {submitted ? (
            <InquiryThankYou
              inquiry={submitted}
              onSendAnother={() => {
                setSubmitted(null)
                setFormKey((k) => k + 1)
              }}
            />
          ) : (
            <div className="border-line rounded-3xl border bg-white p-5 shadow-sm md:p-8">
              <InquiryForm
                key={formKey}
                sections={priceList.status === 'success' ? priceList.data : undefined}
                initialServiceSlug={searchParams.get(PARAMS.service) ?? undefined}
                initialPackageId={searchParams.get(PARAMS.package) ?? undefined}
                onSubmitted={setSubmitted}
              />
              {priceList.status === 'error' && (
                <p className="text-muted mt-4 text-sm">
                  Chưa tải được danh sách dịch vụ – bạn vẫn gửi được yêu cầu, chúng tôi sẽ tư vấn
                  trọn gói.
                </p>
              )}
            </div>
          )}
        </div>

        <aside aria-labelledby="contact-aside-title" className="space-y-6">
          <div className="bg-primary surface-dark rounded-3xl p-6 text-white">
            <h2 id="contact-aside-title" className="text-xl font-bold">
              Cần tư vấn ngay?
            </h2>
            <p className="text-cream/85 mt-1 text-sm">
              Gọi hoặc nhắn Zalo, chúng tôi trả lời liền.
            </p>
            <div className="mt-4 grid gap-3">
              <a
                href={BUSINESS.hotlineHref}
                className="bg-cream text-primary hover:bg-blush inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-semibold"
              >
                <Phone className="size-4" aria-hidden="true" />
                {BUSINESS.hotline}
              </a>
              <a
                href={BUSINESS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-cream/50 hover:bg-cream/10 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border font-semibold"
              >
                <ZaloIcon className="size-5" />
                Chat Zalo
              </a>
            </div>
          </div>

          <ul className="space-y-3 text-sm">
            {PROMISES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-2.5">
                <Icon className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>

          <div className="border-line rounded-2xl border bg-white p-5">
            <h3 className="mb-3 font-sans font-semibold">Văn phòng</h3>
            <ContactInfo showServiceAreas />
          </div>
        </aside>
      </div>
    </>
  )
}
