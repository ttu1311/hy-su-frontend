import { Construction } from 'lucide-react'
import { Link } from 'react-router'
import { BUSINESS } from '../constants/business'

/** Trang tạm cho các route chưa làm – sẽ được thay dần qua từng phase */
export function PlaceholderPage({ title }: { title: string }) {
  return (
    <>
      <title>{`${title} – ${BUSINESS.name}`}</title>
      <div className="container-page py-20 text-center">
        <Construction className="text-gold mx-auto size-12" aria-hidden="true" />
        <h1 className="mt-4 text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="text-muted mt-3">Trang này đang được xây dựng.</p>
        <Link
          to="/"
          className="bg-primary hover:bg-primary-dark mt-8 inline-flex min-h-11 items-center rounded-full px-6 font-semibold text-white"
        >
          Về trang chủ
        </Link>
      </div>
    </>
  )
}
