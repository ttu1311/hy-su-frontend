/**
 * Link ẩn, chỉ hiện khi bấm Tab lần đầu: giúp người dùng bàn phím/trình đọc màn hình
 * bỏ qua menu, nhảy thẳng vào nội dung chính. Nền trắng + bóng để nổi rõ trên mọi nền
 * (kể cả thanh đỏ trên cùng của header).
 */
export function SkipLink({ targetId }: { targetId: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="text-primary sr-only z-50 rounded-md bg-white px-4 py-2 font-semibold shadow-lg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Bỏ qua đến nội dung chính
    </a>
  )
}
