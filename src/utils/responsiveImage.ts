/**
 * Tạo `srcset` để trình duyệt tự chọn cỡ ảnh vừa với khung hiển thị.
 * VD: thẻ dịch vụ rộng 380px trên điện thoại chỉ cần ảnh ~800px, không cần ảnh gốc 1200px.
 *
 * Hiện chỉ áp dụng cho ảnh demo picsum (đổi được cỡ ngay trên URL, trả về WebP nhẹ hơn JPEG).
 * Ảnh khác (ảnh quản trị tải lên – đã nén sẵn ≤1200px; ảnh trong public/images/) → không có
 * srcset, trình duyệt dùng `src` như bình thường.
 * Khi có ảnh thật nhiều cỡ (hoặc dùng dịch vụ ảnh như Cloudinary/imgix), chỉ cần thêm cách
 * dựng URL theo cỡ vào hàm này – component không phải sửa.
 */

const PICSUM_URL = /^https:\/\/picsum\.photos\/seed\/([^/]+)\/(\d+)\/(\d+)$/

/** Các cỡ ảnh (chiều ngang, px) mặc định */
export const DEFAULT_IMAGE_WIDTHS = [400, 600, 700, 800, 1200]

export function buildSrcSet(url: string, widths = DEFAULT_IMAGE_WIDTHS): string | undefined {
  const match = PICSUM_URL.exec(url)
  if (!match) return undefined

  const [, seed, w, h] = match
  const originalWidth = Number(w)
  const ratio = Number(h) / originalWidth
  const usable = widths.filter((width) => width <= originalWidth)
  if (usable.length === 0) return undefined

  return usable
    .map(
      (width) =>
        `https://picsum.photos/seed/${seed}/${width}/${Math.round(width * ratio)}.webp ${width}w`,
    )
    .join(', ')
}
