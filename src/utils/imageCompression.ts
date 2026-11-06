/**
 * Nén ảnh ngay trong trình duyệt bằng <canvas>, trước khi lưu vào localStorage.
 * Ảnh điện thoại thường 3–8MB, 4000px; localStorage chỉ chứa được khoảng 5MB cho CẢ trang web.
 * Thu cạnh dài về ~1200px và lưu WebP/JPEG chất lượng 0.8 → mỗi ảnh còn khoảng 100–250KB.
 */

export const IMAGE_MAX_SIDE = 1200
export const IMAGE_QUALITY = 0.8
/** File gốc lớn hơn mức này thì từ chối luôn (giải mã ảnh quá lớn dễ làm treo tab) */
export const MAX_SOURCE_BYTES = 25 * 1024 * 1024

/**
 * Tính kích thước mới để cạnh dài nhất không vượt `maxSide`, GIỮ NGUYÊN tỉ lệ.
 * Ảnh đã nhỏ hơn thì giữ nguyên (không phóng to).
 */
export function fitWithin(
  width: number,
  height: number,
  maxSide: number = IMAGE_MAX_SIDE,
): { width: number; height: number } {
  if (width <= 0 || height <= 0) throw new Error('Kích thước ảnh không hợp lệ')
  const scale = Math.min(1, maxSide / Math.max(width, height))
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  }
}

/**
 * Ước lượng số byte thật của một data URL ("data:image/webp;base64,....").
 * Base64 dùng 4 ký tự cho mỗi 3 byte, nên byte ≈ số ký tự × 3/4 (trừ ký tự "=" đệm ở cuối).
 */
export function estimateDataUrlBytes(dataUrl: string): number {
  const commaIndex = dataUrl.indexOf(',')
  if (!dataUrl.startsWith('data:') || commaIndex === -1) return 0
  const base64 = dataUrl.slice(commaIndex + 1)
  const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0
  return Math.floor((base64.length * 3) / 4) - padding
}

/** 153600 → "150 KB", 2621440 → "2,5 MB" */
export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / 1024 / 1024).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} MB`
}

export interface CompressedImage {
  /** data URL – lưu thẳng vào localStorage, dùng làm `src` của <img> */
  dataUrl: string
  width: number
  height: number
  bytes: number
  originalBytes: number
}

/** Nén một file ảnh. Lỗi (không phải ảnh, HEIC không đọc được…) → ném Error tiếng Việt */
export async function compressImage(
  file: File,
  { maxSide = IMAGE_MAX_SIDE, quality = IMAGE_QUALITY } = {},
): Promise<CompressedImage> {
  if (!file.type.startsWith('image/')) {
    throw new Error(`“${file.name}” không phải file ảnh.`)
  }
  if (file.size > MAX_SOURCE_BYTES) {
    throw new Error(`“${file.name}” quá lớn (trên 25MB).`)
  }

  let bitmap: ImageBitmap
  try {
    // createImageBitmap giải mã ảnh và tự xoay đúng chiều theo thông tin EXIF của điện thoại
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error(
      `Không đọc được “${file.name}”. Ảnh HEIC của iPhone hãy đổi sang JPEG rồi thử lại.`,
    )
  }

  const { width, height } = fitWithin(bitmap.width, bitmap.height, maxSide)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Trình duyệt không hỗ trợ nén ảnh.')
  // Nền trắng: ảnh PNG trong suốt khi lưu JPEG sẽ không bị nền đen
  context.fillStyle = '#ffffff'
  context.fillRect(0, 0, width, height)
  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  // Ưu tiên WebP (nhỏ hơn JPEG ~25%); trình duyệt không hỗ trợ thì trả về PNG → đổi sang JPEG
  let dataUrl = canvas.toDataURL('image/webp', quality)
  if (!dataUrl.startsWith('data:image/webp')) dataUrl = canvas.toDataURL('image/jpeg', quality)

  return { dataUrl, width, height, bytes: estimateDataUrlBytes(dataUrl), originalBytes: file.size }
}
