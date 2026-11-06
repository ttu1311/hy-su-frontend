// Công cụ giả lập "gọi mạng" cho lớp api khi chưa có backend.

/** Lỗi trả về từ lớp api – `message` đã là tiếng Việt, hiện thẳng cho người dùng được */
export class ApiError extends Error {
  /** Mã lỗi để code phân biệt các trường hợp (VD: 'QUOTA_EXCEEDED' = bộ nhớ trình duyệt đầy) */
  readonly code?: string

  constructor(message: string, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.code = code
  }
}

const MIN_DELAY_MS = 300
const MAX_DELAY_MS = 700

/**
 * Độ trễ giả chỉ bật khi chạy dev (để thấy trạng thái đang tải / khung xương).
 * Bản build: dữ liệu nằm ngay trong trình duyệt, không có mạng thật → không bắt khách chờ vô ích.
 */
function randomDelay(): Promise<void> {
  if (!import.meta.env.DEV) return Promise.resolve()
  const ms = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS)
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Thêm ?mockError=1 vào URL để ép mọi lời gọi api bị lỗi – dùng để xem giao diện lỗi */
function shouldFail(): boolean {
  return new URLSearchParams(window.location.search).get('mockError') === '1'
}

/**
 * Bọc một hàm lấy dữ liệu: khi dev chờ 300–700ms (để thấy trạng thái loading),
 * có thể giả lỗi, và trả về BẢN SAO để component lỡ sửa cũng không hỏng dữ liệu gốc.
 */
export async function simulateRequest<T>(getData: () => T): Promise<T> {
  await randomDelay()
  if (shouldFail()) {
    throw new ApiError('Không thể tải dữ liệu. Vui lòng kiểm tra kết nối và thử lại.')
  }
  return structuredClone(getData())
}
