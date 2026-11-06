import { MapPin, Search } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { picsum } from '../../data/images'
import { useAsync } from '../../hooks/useAsync'
import { api } from '../../services/api'

// Ảnh nền hero – đặt ở đây vì là ảnh trang trí của giao diện, không phải dữ liệu
const HERO_IMAGE = picsum('hero', 1920, 1080)
const HERO_IMAGE_MOBILE = picsum('hero', 900, 1200)

const POPULAR_KEYWORDS = ['Cổng hoa', 'Tráp ăn hỏi', 'Xe cưới', 'Chụp ảnh cưới']

export function HeroSearch() {
  const navigate = useNavigate()
  const regions = useAsync(() => api.getRegions(), [])
  const [keyword, setKeyword] = useState('')
  const [regionCode, setRegionCode] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Đưa điều kiện tìm kiếm lên URL → trang danh sách đọc lại (Phase 2)
    const params = new URLSearchParams()
    if (keyword.trim()) params.set('q', keyword.trim())
    if (regionCode) params.set('khu-vuc', regionCode)
    const query = params.toString()
    navigate(query ? `/dich-vu?${query}` : '/dich-vu')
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
          Sàn dịch vụ cưới hỏi
        </p>
        <h1 id="hero-title" className="max-w-3xl text-4xl leading-[1.15] font-bold md:text-6xl">
          Chọn trọn vẹn dịch vụ cho ngày vui của bạn
        </h1>
        <p className="text-cream/90 mt-5 max-w-2xl text-base leading-relaxed md:text-lg">
          So sánh giá cổng hoa, tráp lễ, xe cưới, chụp ảnh, MC… từ hàng trăm nhà cung cấp uy tín gần
          bạn.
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
            <MapPin className="text-muted size-5 shrink-0" aria-hidden="true" />
            <span className="sr-only">Khu vực</span>
            <select
              value={regionCode}
              onChange={(e) => setRegionCode(e.target.value)}
              className="w-full cursor-pointer bg-transparent py-2 outline-none"
            >
              <option value="">Toàn quốc</option>
              {regions.status === 'success' &&
                regions.data.map((region) => (
                  <option key={region.code} value={region.code}>
                    {region.name}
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

        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-cream/80">Phổ biến:</span>
          {POPULAR_KEYWORDS.map((word) => (
            <Link
              key={word}
              to={`/dich-vu?q=${encodeURIComponent(word.toLowerCase())}`}
              className="border-cream/40 hover:border-gold-light hover:text-gold-light inline-flex min-h-9 items-center rounded-full border px-3.5 backdrop-blur-sm"
            >
              {word}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
