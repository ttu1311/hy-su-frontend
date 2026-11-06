/**
 * Tải font web (Be Vietnam Pro, Playfair Display) – có tính toán thời điểm:
 *
 *  - Lần ĐẦU vào trang (máy chưa có font): đợi ẢNH ĐẦU TRANG tải xong rồi mới tải font.
 *    Lý do: font nặng ~190KB; tải cùng lúc thì nó giành đường truyền với ảnh lớn đầu trang
 *    (ảnh LCP) → ảnh hiện chậm, điểm Lighthouse giảm rõ trên mạng 4G chậm.
 *    "Ảnh đầu trang" = ảnh có fetchpriority="high" (ImageWithFallback `priority`, ảnh hero).
 *    Trang không có ảnh như vậy → tải font gần như ngay. Chờ tối đa MAX_WAIT_MS.
 *    Trong lúc chờ, chữ hiện bằng font dự phòng đã chỉnh cùng kích thước (fallback-fonts.css)
 *    nên khi đổi sang font thật, trang không bị nhảy – chỉ đổi kiểu chữ.
 *  - Những lần SAU (font đã nằm trong bộ nhớ đệm trình duyệt): tải ngay, gần như không thấy đổi.
 *
 * Ghi nhớ "đã tải font" bằng một khoá nhỏ trong localStorage (không phải dữ liệu người dùng).
 */

const FONTS_CACHED_KEY = 'hysu.v1.fontsCached'
/** Chờ ảnh đầu trang lâu nhất bao lâu */
const MAX_WAIT_MS = 2500
/** Sau khi trang tải xong mà vẫn chưa thấy ảnh đầu trang nào → coi như trang không có */
const NO_PRIORITY_IMAGE_MS = 400

function wasLoadedBefore(): boolean {
  try {
    return window.localStorage.getItem(FONTS_CACHED_KEY) === '1'
  } catch {
    return false
  }
}

function load() {
  // import() file CSS: Vite tách thành file .css riêng, chỉ chèn vào trang khi gọi tới đây
  void import('../assets/fonts/fonts.css').then(() => {
    try {
      window.localStorage.setItem(FONTS_CACHED_KEY, '1')
    } catch {
      // Bị chặn lưu trữ (ẩn danh) → lần sau lại chờ ảnh, không sao
    }
  })
}

function isPriorityImage(target: EventTarget | null): boolean {
  return target instanceof HTMLImageElement && target.fetchPriority === 'high'
}

export function loadWebFonts() {
  if (wasLoadedBefore()) {
    load()
    return
  }

  let started = false
  const start = () => {
    if (started) return
    started = true
    document.removeEventListener('load', onImageDone, true)
    document.removeEventListener('error', onImageDone, true)
    load()
  }
  // Sự kiện load/error của <img> không "nổi bọt" lên document, nhưng bắt được ở pha capture (true)
  const onImageDone = (event: Event) => {
    if (isPriorityImage(event.target)) start()
  }
  document.addEventListener('load', onImageDone, true)
  document.addEventListener('error', onImageDone, true)

  setTimeout(start, MAX_WAIT_MS)
  const checkForPriorityImage = () =>
    setTimeout(() => {
      if (!document.querySelector('img[fetchpriority="high"]')) start()
    }, NO_PRIORITY_IMAGE_MS)
  if (document.readyState === 'complete') checkForPriorityImage()
  else window.addEventListener('load', checkForPriorityImage, { once: true })
}
