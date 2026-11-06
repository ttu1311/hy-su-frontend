import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { BUSINESS } from '../../constants/business'
import { CONSULT_LINK, MAIN_NAV } from '../../constants/navigation'
import { useAsync } from '../../hooks/useAsync'
import { api } from '../../services/api'
import { Logo } from '../ui/Logo'
import { FacebookIcon, TikTokIcon, ZaloIcon } from '../ui/SocialIcons'

// Tính một lần khi nạp file, không tính lại mỗi lần render
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  // Cột "Dịch vụ" lấy danh mục qua lớp api; đang tải hoặc lỗi thì để trống, không cần báo
  const categories = useAsync(() => api.getCategories(), [])

  return (
    <footer className="bg-ink text-cream/85 mt-16">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="text-sm leading-relaxed">{BUSINESS.description}</p>
          <div className="flex gap-3">
            {BUSINESS.social.facebook && (
              <SocialLink href={BUSINESS.social.facebook} label="Facebook">
                <FacebookIcon className="size-5" />
              </SocialLink>
            )}
            {BUSINESS.social.tiktok && (
              <SocialLink href={BUSINESS.social.tiktok} label="TikTok">
                <TikTokIcon className="size-5" />
              </SocialLink>
            )}
            <SocialLink href={BUSINESS.zaloUrl} label="Zalo">
              <ZaloIcon className="size-5" />
            </SocialLink>
          </div>
        </div>

        <FooterColumn title="Khám phá">
          {[...MAIN_NAV, CONSULT_LINK].map((item) => (
            <li key={item.to}>
              <FooterLink to={item.to}>{item.label}</FooterLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Dịch vụ">
          {categories.status === 'success' &&
            categories.data.map((category) => (
              <li key={category.id}>
                <FooterLink to={`/danh-muc/${category.slug}`}>{category.name}</FooterLink>
              </li>
            ))}
        </FooterColumn>

        <FooterColumn title="Liên hệ">
          <li>
            <a
              href={BUSINESS.hotlineHref}
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <Phone className="text-gold-light size-4 shrink-0" aria-hidden="true" />
              Hotline: {BUSINESS.hotline}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <Mail className="text-gold-light size-4 shrink-0" aria-hidden="true" />
              {BUSINESS.email}
            </a>
          </li>
          <li>
            <a
              href={BUSINESS.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 hover:text-white"
            >
              <MapPin className="text-gold-light mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {BUSINESS.address}
            </a>
          </li>
          {BUSINESS.workingHours.map((wh) => (
            <li key={wh.days} className="flex items-start gap-2">
              <Clock className="text-gold-light mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                {wh.days}: {wh.hours}
              </span>
            </li>
          ))}
          <li className="text-cream/70 pt-1 text-xs">
            Phục vụ: {BUSINESS.serviceAreas.join(', ')}
          </li>
        </FooterColumn>
      </div>

      <div className="border-cream/15 border-t">
        <div className="container-page text-cream/70 flex flex-col gap-1 pt-5 pr-16 pb-24 text-xs sm:flex-row sm:justify-between md:pr-24 md:pb-5">
          <p>
            © {CURRENT_YEAR} {BUSINESS.name}. Bảo lưu mọi quyền.
          </p>
          <p>Bản demo – thông tin và hình ảnh trên trang là dữ liệu mẫu.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-gold-light mb-4 font-sans text-sm font-semibold tracking-wider uppercase">
        {title}
      </h2>
      <ul className="space-y-2.5 text-sm">{children}</ul>
    </div>
  )
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="hover:text-white hover:underline">
      {children}
    </Link>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="border-cream/25 hover:border-gold-light hover:text-gold-light inline-flex size-11 items-center justify-center rounded-full border"
    >
      {children}
    </a>
  )
}
