import { Link } from 'react-router'
import { BUSINESS } from '../constants/business'

export function NotFoundPage() {
  return (
    <>
      <title>{`Không tìm thấy trang – ${BUSINESS.name}`}</title>
      {/* SPA luôn trả mã 200 kể cả khi trang không tồn tại → báo Google đừng lưu trang này */}
      <meta name="robots" content="noindex" />
      <div className="container-page py-20 text-center">
        <p className="font-heading text-primary text-7xl font-bold">404</p>
        <h1 className="mt-4 text-2xl font-bold md:text-3xl">Không tìm thấy trang</h1>
        <p className="text-muted mt-3">Đường dẫn có thể đã bị đổi hoặc không tồn tại.</p>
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
