import { useCallback, useEffect, useState, type DependencyList } from 'react'

/**
 * Ba trạng thái của một lần tải dữ liệu. Dùng "discriminated union" theo `status`
 * nên khi `status === 'success'` TypeScript biết chắc `data` có giá trị.
 */
export type AsyncState<T> =
  { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; error: Error }

/**
 * Gọi một hàm async khi component hiện lên (và mỗi khi `deps` đổi).
 * Bản tự viết, nhỏ gọn, thay cho thư viện như TanStack Query.
 *
 * @example
 * const categories = useAsync(() => api.getCategories(), [])
 * if (categories.status === 'loading') return <Skeleton />
 */
export function useAsync<T>(
  fn: () => Promise<T>,
  deps: DependencyList,
): AsyncState<T> & { retry: () => void } {
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading' })
  // Tăng số này để chạy lại effect → tải lại dữ liệu (nút "Thử lại")
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // Nếu deps đổi hoặc component bị gỡ trước khi tải xong, bỏ qua kết quả cũ
    // để không ghi đè dữ liệu mới bằng dữ liệu cũ ("race condition").
    let ignore = false
    setState({ status: 'loading' })

    fn().then(
      (data) => {
        if (!ignore) setState({ status: 'success', data })
      },
      (error: unknown) => {
        if (!ignore) {
          setState({
            status: 'error',
            error: error instanceof Error ? error : new Error(String(error)),
          })
        }
      },
    )

    return () => {
      ignore = true
    }
    // `fn` là hàm mới sau mỗi lần render nên không đưa vào deps; người gọi tự liệt kê deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  return { ...state, retry }
}
