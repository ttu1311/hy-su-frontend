import { LayoutGrid, Search } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { BUSINESS, YEARS_OF_EXPERIENCE } from '../../constants/business'
import { picsum } from '../../data/images'
import { useAsync } from '../../hooks/useAsync'
import { api } from '../../services/api'

// Ảnh nền hero – đặt ở đây vì là ảnh trang trí của giao diện, không phải dữ liệu
const HERO_IMAGE = picsum('hero', 1920, 1080)
const HERO_IMAGE_MOBILE = picsum('hero', 900, 1200)

export function HeroSearch() {
  const navigate = useNavigate()
  const categories = useAsync(() => api.getCategories(), [])
  const [keyword, setKeyword] = useState('')
  const [categorySlug, setCategorySlug] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Đưa từ khoá lên URL → trang danh sách đọc lại (Phase 3).
    // Có chọn danh mục thì sang trang danh mục đó, không thì sang trang tất cả dịch vụ.
    const query = keyword.trim() ? `?${new URLSearchParams({ q: keyword.trim() })}` : ''
    navigate(categorySlug ? `/danh-muc/${categorySlug}${query}` : `/dich-vu${query}`)
  }

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* <picture>: điện thoại tải ảnh dọc nhỏ, máy tính tải ảnh ngang lớn */}
      <picture>
        <source media="(min-width: 768px)" srcSet={HERO_IMAGE} />
        <img
          src={HERO_IMAGE_MOBILE}
          alt=""
          fetchPriority="high"
          className="bg-ink absolute inset-0 -z-20 size-full object-cover"
        />
      </picture>
      {/* Lớp phủ tối giúp chữ trắng đủ tương phản trên mọi ảnh */}
      <div
        aria-hidden="true"
        className="from-ink/85 via-ink/60 to-primary-dark/70 absolute inset-0 -z-10 bg-gradient-to-br"
      />

      <div className="container-page py-16 text-white md:py-28">
        <p className="text-gold-light mb-4 text-xs font-semibold tracking-[0.3em] uppercase md:text-sm">
          {BUSINESS.name} · {YEARS_OF_EXPERIENCE} năm kinh nghiệm
        </p>
        <h1 id="hero-title" className="max-w-3xl text-4xl leading-[1.15] font-bold md:text-6xl">
          Trọn vẹn ngày vui, trọn gói một đầu mối
        </h1>
        <p className="text-cream/90 mt-5 max-w-2xl text-base leading-relaxed md:text-lg">
          Cổng hoa, bàn thờ gia tiên, tráp lễ, rạp cưới, xe hoa, chụp ảnh, MC… {BUSINESS.name} lo
          trọn gói với bảng giá rõ ràng.
        </p>

        <form
          role="search"
          onSubmit={handleSubmit}
          className="text-ink mt-8 grid max-w-3xl gap-2 rounded-2xl bg-white p-2 shadow-xl md:grid-cols-[1fr_14rem_auto] md:rounded-full"
        >
          <label className="flex min-h-12 items-center gap-2 rounded-full px-3">
            <Search className="text-muted size-5 shrink-0" aria-hidden="true" />
            <span className="sr-only">Bạn cần dịch vụ gì?</span>
            <input
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Bạn cần dịch vụ gì? VD: cổng hoa"
              className="placeholder:text-muted/80 w-full bg-transparent py-2 outline-none"
            />
          </label>

          <label className="border-line flex min-h-12 items-center gap-2 border-t px-3 md:border-t-0 md:border-l">
            <LayoutGrid className="text-muted size-5 shrink-0" aria-hidden="true" />
            <span className="sr-only">Danh mục</span>
            <select
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
              className="w-full cursor-pointer bg-transparent py-2 outline-none"
            >
              <option value="">Tất cả danh mục</option>
              {categories.status === 'success' &&
                categories.data.map((category) => (
                  <option key={category.id} value={category.slug}>
                    {category.name}
                  </option>
                ))}
            </select>
          </label>

          <button
            type="submit"
            className="bg-primary hover:bg-primary-dark inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 font-semibold text-white transition-colors"
          >
            <Search className="size-5" aria-hidden="true" />
            Tìm kiếm
          </button>
        </form>

        {/* Lối tắt tới 4 danh mục đầu tiên – chỉ hiện khi đã tải xong danh mục */}
        {categories.status === 'success' && (
          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-cream/80">Phổ biến:</span>
            {categories.data.slice(0, 4).map((category) => (
              <Link
                key={category.id}
                to={`/danh-muc/${category.slug}`}
                className="border-cream/40 hover:border-gold-light hover:text-gold-light inline-flex min-h-9 items-center rounded-full border px-3.5 backdrop-blur-sm"
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
