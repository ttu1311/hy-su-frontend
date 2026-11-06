import { Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { MAIN_NAV, SITE } from '../../constants/site'
import { Logo } from '../ui/Logo'
import { FacebookIcon, TikTokIcon, ZaloIcon } from '../ui/SocialIcons'

const PROVIDER_LINKS = [
  { label: 'Đăng ký nhà cung cấp', to: '/dang-ky' },
  { label: 'Đăng dịch vụ', to: '/kenh-ncc/dich-vu/moi' },
  { label: 'Kênh nhà cung cấp', to: '/kenh-ncc' },
]

// Tính một lần khi nạp file, không tính lại mỗi lần render
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-ink text-cream/85 mt-16">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="text-sm leading-relaxed">{SITE.description}</p>
          <div className="flex gap-3">
            <SocialLink href={SITE.social.facebook} label="Facebook">
              <FacebookIcon className="size-5" />
            </SocialLink>
            <SocialLink href={SITE.social.tiktok} label="TikTok">
              <TikTokIcon className="size-5" />
            </SocialLink>
            <SocialLink href={SITE.zaloUrl} label="Zalo">
              <ZaloIcon className="size-5" />
            </SocialLink>
          </div>
        </div>

        <FooterColumn title="Khám phá">
          {MAIN_NAV.map((item) => (
            <li key={item.to}>
              <FooterLink to={item.to}>{item.label}</FooterLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Dành cho nhà cung cấp">
          {PROVIDER_LINKS.map((item) => (
            <li key={item.to}>
              <FooterLink to={item.to}>{item.label}</FooterLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Liên hệ">
          <li>
            <a href={SITE.hotlineHref} className="inline-flex items-center gap-2 hover:text-white">
              <Phone className="text-gold-light size-4" aria-hidden="true" />
              {SITE.hotline}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <Mail className="text-gold-light size-4" aria-hidden="true" />
              {SITE.email}
            </a>
          </li>
          <li className="inline-flex items-center gap-2">
            <MapPin className="text-gold-light size-4" aria-hidden="true" />
            {SITE.address}
          </li>
        </FooterColumn>
      </div>

      <div className="border-cream/15 border-t">
        <div className="container-page text-cream/70 flex flex-col gap-1 pt-5 pb-24 text-xs sm:flex-row sm:justify-between md:pr-24 md:pb-5">
          <p>
            © {CURRENT_YEAR} {SITE.name}. Bảo lưu mọi quyền.
          </p>
          <p>Bản demo – dữ liệu trên trang là dữ liệu mẫu.</p>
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
