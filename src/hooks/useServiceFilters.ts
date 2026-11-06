import { useCallback, useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router'
import {
  DEFAULT_SORT,
  FILTER_PARAMS,
  PAGE_SIZE,
  PRICE_RANGES,
  SORT_OPTIONS,
} from '../constants/serviceFilters'
import type { PriceRange, ServiceQuery, ServiceSort } from '../types'

/** Bộ lọc hiện tại, đọc ra từ URL */
export interface ServiceFilters {
  q: string
  categorySlug?: string
  priceRange?: PriceRange
  sort: ServiceSort
  /** Số lượt đã bấm "Xem thêm" + 1 */
  page: number
}

const MAX_PAGE = 50

/**
 * URL là "nguồn sự thật" duy nhất của bộ lọc:
 *   /danh-muc/cong-hoa-cuoi?q=hoa+tuoi&gia=2-5tr&sap-xep=gia-tang&trang=2
 *
 * - ĐỌC: mỗi lần render, parse URL thành `filters` (giá trị lạ trên URL thì bỏ qua).
 * - GHI: các hàm set… chỉ sửa URL; React Router render lại → `filters` mới → trang tải lại.
 * Nhờ vậy Back/Forward, F5, gửi link cho người khác đều giữ đúng bộ lọc.
 */
export function useServiceFilters() {
  const { categorySlug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = useMemo<ServiceFilters>(() => {
    const priceParam = searchParams.get(FILTER_PARAMS.price)
    const sortParam = searchParams.get(FILTER_PARAMS.sort)
    const page = Number(searchParams.get(FILTER_PARAMS.page))
    return {
      q: searchParams.get(FILTER_PARAMS.query)?.trim() ?? '',
      categorySlug,
      priceRange: PRICE_RANGES.find((r) => r.param === priceParam)?.value,
      sort: SORT_OPTIONS.find((s) => s.param === sortParam)?.value ?? DEFAULT_SORT,
      page: Number.isInteger(page) && page >= 1 && page <= MAX_PAGE ? page : 1,
    }
  }, [searchParams, categorySlug])

  /**
   * Sửa một số tham số trên URL. Mặc định xoá `trang` (đổi bộ lọc thì quay về trang đầu).
   * `replace: true` = thay mục lịch sử hiện tại thay vì thêm mục mới (Back không đi qua từng bước).
   */
  const updateParams = useCallback(
    (
      changes: Partial<Record<keyof typeof FILTER_PARAMS, string | null>>,
      { replace = false, resetPage = true } = {},
    ) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          for (const [key, value] of Object.entries(changes)) {
            const param = FILTER_PARAMS[key as keyof typeof FILTER_PARAMS]
            if (value) next.set(param, value)
            else next.delete(param)
          }
          if (resetPage) next.delete(FILTER_PARAMS.page)
          return next
        },
        { replace },
      )
    },
    [setSearchParams],
  )

  // Gõ tìm kiếm: replace để không tạo một mục lịch sử cho mỗi lần gõ
  const setQuery = useCallback(
    (q: string) => updateParams({ query: q.trim() || null }, { replace: true }),
    [updateParams],
  )

  const setPriceRange = useCallback(
    (range?: PriceRange) =>
      updateParams({ price: PRICE_RANGES.find((r) => r.value === range)?.param ?? null }),
    [updateParams],
  )

  // Sắp xếp mặc định thì không ghi lên URL cho gọn
  const setSort = useCallback(
    (sort: ServiceSort) =>
      updateParams({
        sort: sort === DEFAULT_SORT ? null : SORT_OPTIONS.find((s) => s.value === sort)?.param,
      }),
    [updateParams],
  )

  const loadMore = useCallback(
    () => updateParams({ page: String(filters.page + 1) }, { replace: true, resetPage: false }),
    [updateParams, filters.page],
  )

  /**
   * Danh mục nằm trên ĐƯỜNG DẪN (/danh-muc/:slug), không phải query string,
   * nên đổi danh mục = sang link khác, giữ nguyên q/gia/sap-xep.
   */
  const categoryHref = useCallback(
    (slug?: string) => {
      const params = new URLSearchParams(searchParams)
      params.delete(FILTER_PARAMS.page)
      const query = params.toString()
      return `${slug ? `/danh-muc/${slug}` : '/dich-vu'}${query ? `?${query}` : ''}`
    },
    [searchParams],
  )

  /** Điều kiện gửi cho api: "Xem thêm" lần n = lấy n × 12 dịch vụ đầu */
  const query = useMemo<ServiceQuery>(
    () => ({
      q: filters.q || undefined,
      categorySlug: filters.categorySlug,
      priceRange: filters.priceRange,
      sort: filters.sort,
      limit: filters.page * PAGE_SIZE,
    }),
    [filters],
  )

  const hasActiveFilters = Boolean(filters.q || filters.categorySlug || filters.priceRange)

  return {
    filters,
    query,
    hasActiveFilters,
    setQuery,
    setPriceRange,
    setSort,
    loadMore,
    categoryHref,
  }
}
