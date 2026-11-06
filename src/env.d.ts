/// <reference types="vite/client" />

/** Biến môi trường dùng trong code (Vite chỉ đưa vào trình duyệt các biến bắt đầu bằng VITE_) */
interface ImportMetaEnv {
  /** 'true' = có khu quản trị /quan-tri. Mặc định: bật khi dev, tắt khi build. */
  readonly VITE_ENABLE_ADMIN?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
