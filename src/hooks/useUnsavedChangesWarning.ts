import { useEffect, useRef } from 'react'
import { useBlocker } from 'react-router'

/**
 * Cảnh báo khi rời trang mà còn thay đổi chưa lưu.
 *  - Chuyển trang trong app (bấm link, Back): useBlocker của React Router "giữ" lần chuyển trang lại,
 *    trang tự hiện hộp hỏi rồi gọi blocker.proceed() (rời đi) hoặc blocker.reset() (ở lại).
 *  - Đóng tab / F5 / gõ địa chỉ khác: chỉ trình duyệt mới chặn được → sự kiện `beforeunload`
 *    (trình duyệt hiện hộp hỏi mặc định của nó, không tuỳ biến được chữ).
 *
 * Trả về `allowLeave()` – gọi ngay trước khi tự chuyển trang sau khi LƯU thành công.
 */
export function useUnsavedChangesWarning(hasUnsavedChanges: boolean) {
  // Ref đổi ngay lập tức (không chờ render) → lần navigate ngay sau khi lưu không bị chặn nhầm
  const leaveAllowed = useRef(false)

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasUnsavedChanges &&
      !leaveAllowed.current &&
      currentLocation.pathname !== nextLocation.pathname,
  )

  useEffect(() => {
    if (!hasUnsavedChanges) return
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [hasUnsavedChanges])

  return {
    blocker,
    allowLeave: () => {
      leaveAllowed.current = true
    },
  }
}
