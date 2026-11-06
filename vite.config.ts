import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/** Các trang cố định đưa vào sitemap.xml (trang dịch vụ/album do quản trị thêm thì không có ở đây) */
const SITEMAP_PAGES = ['/', '/dich-vu', '/bang-gia', '/album', '/gioi-thieu', '/tu-van']

/**
 * Địa chỉ trang web sau khi deploy – cần cho ảnh xem trước (og:image phải là link đầy đủ),
 * sitemap.xml và robots.txt. Thứ tự ưu tiên:
 *  1. SITE_URL tự đặt (file .env.local hoặc biến môi trường trên Vercel/Netlify)
 *  2. Vercel tự cung cấp VERCEL_PROJECT_PRODUCTION_URL (dạng ten-du-an.vercel.app)
 *  3. Netlify tự cung cấp URL (dạng https://ten-du-an.netlify.app)
 *  4. Không có gì → localhost (chỉ hợp lệ khi chạy thử trên máy)
 */
function resolveSiteUrl(env: Record<string, string>): string {
  const url =
    env.SITE_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    env.URL ||
    'http://localhost:4173'
  return url.replace(/\/+$/, '')
}

/** Thay %SITE_URL% trong index.html, và tạo robots.txt + sitemap.xml khi build */
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'hysu-seo-files',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    generateBundle() {
      if (siteUrl.startsWith('http://localhost')) {
        this.warn(
          'Chưa có SITE_URL – ảnh xem trước (og:image) và sitemap đang trỏ về localhost. Xem README, mục Deploy.',
        )
      }
      const today = new Date().toISOString().slice(0, 10)
      const urls = SITEMAP_PAGES.map(
        (path) => `  <url><loc>${siteUrl}${path}</loc><lastmod>${today}</lastmod></url>`,
      ).join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Tham số thứ 3 là '' → đọc cả biến không có tiền tố VITE_ (chỉ dùng ở đây, không lộ ra trình duyệt)
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss(), seoFiles(resolveSiteUrl(env))],
  }
})
