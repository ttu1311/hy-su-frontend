import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { ToastProvider } from './components/ui/ToastProvider'
// Font dự phòng (Arial/Times New Roman chỉnh cùng cỡ với font thật) – có sẵn, không phải tải
import './assets/fonts/fallback-fonts.css'
import './index.css'
import { router } from './router'
import { loadWebFonts } from './utils/loadWebFonts'

// index.html có sẵn tiêu đề + mô tả chung cho các ứng dụng không chạy JS (Zalo, Facebook).
// Khi app chạy, mỗi trang tự khai báo <title>/<meta description> riêng → gỡ thẻ chung để không bị trùng.
document.head.querySelectorAll('[data-default]').forEach((element) => element.remove())

// Font thật tự lưu trong trang (thay cho Google Fonts) – tải sau ảnh đầu trang, xem hàm này
loadWebFonts()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  </StrictMode>,
)
