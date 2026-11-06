import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

interface SectionHeadingProps {
  /** id để <section aria-labelledby> trỏ tới */
  id: string
  eyebrow?: string
  title: string
  description?: string
  /** Link "Xem tất cả" bên phải tiêu đề */
  link?: { to: string; label: string }
  align?: 'left' | 'center'
  /** 'light': chữ sáng cho section nền tối */
  tone?: 'dark' | 'light'
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  link,
  align = 'left',
  tone = 'dark',
}: SectionHeadingProps) {
  const light = tone === 'light'
  return (
    <div
      className={clsx(
        'mb-8 flex flex-col gap-4 md:mb-10',
        align === 'center'
          ? 'items-center text-center'
          : 'sm:flex-row sm:items-end sm:justify-between',
      )}
    >
      <div className={clsx(align === 'center' && 'max-w-2xl')}>
        {eyebrow && (
          <p
            className={clsx(
              'mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase',
              light ? 'text-gold-light' : 'text-primary',
            )}
          >
            <span className="bg-gold h-px w-6" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className={clsx('text-3xl leading-tight font-bold md:text-4xl', light && 'text-cream')}
        >
          {title}
        </h2>
        {description && (
          <p className={clsx('mt-3 leading-relaxed', light ? 'text-cream/80' : 'text-muted')}>
            {description}
          </p>
        )}
      </div>
      {link && (
        <Link
          to={link.to}
          className={clsx(
            'group inline-flex min-h-11 shrink-0 items-center gap-1.5 font-semibold hover:underline',
            light ? 'text-gold-light' : 'text-primary',
          )}
        >
          {link.label}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  )
}
