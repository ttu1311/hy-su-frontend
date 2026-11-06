import { SITE } from '../constants/site'

/** Trang chủ TẠM cho Phase 1a – Phase 1b sẽ thay bằng đủ 8 section */
export function HomePage() {
  return (
    <>
      {/* React 19 tự đưa thẻ <title> này lên <head> */}
      <title>{`${SITE.name} – ${SITE.tagline}`}</title>

      <section className="bg-blush/50">
        <div className="container-page py-16 text-center md:py-24">
          <p className="text-primary mb-3 text-sm font-semibold tracking-[0.25em] uppercase">
            {SITE.tagline}
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl leading-tight font-bold md:text-6xl">
            Chọn trọn vẹn dịch vụ cho ngày vui của bạn
          </h1>
          <p className="text-muted mx-auto mt-5 max-w-2xl text-base leading-relaxed md:text-lg">
            {SITE.description}
          </p>
          <p className="border-line bg-cream text-muted mt-8 inline-block rounded-full border px-4 py-2 text-sm">
            Trang chủ tạm (Phase 1a) – nội dung đầy đủ sẽ có ở Phase 1b.
          </p>
        </div>
      </section>
    </>
  )
}
