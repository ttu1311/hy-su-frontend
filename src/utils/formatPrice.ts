import { PRICE_UNIT_LABELS } from '../constants/priceUnits'
import type { PriceOption, PriceUnit } from '../types'

// Tạo một lần rồi dùng lại – tạo Intl.NumberFormat mỗi lần gọi khá tốn.
const numberFormatter = new Intl.NumberFormat('vi-VN')

/** 3500000 → "3.500.000" */
export function formatNumber(amount: number): string {
  return numberFormatter.format(amount)
}

/** 3500000 → "3.500.000 đ" */
export function formatVnd(amount: number): string {
  return `${formatNumber(amount)} đ`
}

/** 'gate' → "/ cổng" */
export function formatUnit(unit: PriceUnit): string {
  return `/ ${PRICE_UNIT_LABELS[unit]}`
}

/**
 * Giá tách thành từng phần để component tự chọn cách trình bày
 * (ví dụ: in đậm phần số tiền, làm mờ phần đơn vị).
 */
export interface PriceParts {
  /** "Từ" */
  prefix?: string
  /** "3.500.000 đ" hoặc "Liên hệ báo giá" */
  main: string
  /** "/ cổng" */
  unit?: string
  /** "3 gói" */
  extra?: string
  /** true khi là "Liên hệ báo giá" */
  isContact: boolean
}

/** Phần giá ngắn gọn để hiện trên thẻ dịch vụ */
export function getPriceParts(price: PriceOption): PriceParts {
  switch (price.type) {
    case 'fixed':
      return { main: formatVnd(price.amount), unit: formatUnit(price.unit), isContact: false }
    case 'from':
      return {
        prefix: 'Từ',
        main: formatVnd(price.amount),
        unit: formatUnit(price.unit),
        isContact: false,
      }
    case 'range':
      return {
        main: `${formatNumber(price.min)} – ${formatVnd(price.max)}`,
        unit: formatUnit(price.unit),
        isContact: false,
      }
    case 'packages': {
      const cheapest = getCheapestPackage(price.packages)
      if (!cheapest) return { main: 'Liên hệ báo giá', isContact: true }
      return {
        prefix: price.packages.length > 1 ? 'Từ' : undefined,
        main: formatVnd(cheapest.amount),
        unit: formatUnit(cheapest.unit),
        extra: `${price.packages.length} gói`,
        isContact: false,
      }
    }
    case 'contact':
      return { main: 'Liên hệ báo giá', isContact: true }
  }
}

/** Giá dạng một chuỗi: "Từ 3.500.000 đ / cổng · 3 gói" (dùng cho aria-label, test) */
export function formatPriceText(price: PriceOption): string {
  const parts = getPriceParts(price)
  const text = [parts.prefix, parts.main, parts.unit].filter(Boolean).join(' ')
  return parts.extra ? `${text} · ${parts.extra}` : text
}

/**
 * Mức giá thấp nhất – dùng để sắp xếp theo giá (Phase 2).
 * Trả về null với "Liên hệ báo giá" để luôn xếp cuối danh sách.
 */
export function getMinPrice(price: PriceOption): number | null {
  switch (price.type) {
    case 'fixed':
    case 'from':
      return price.amount
    case 'range':
      return price.min
    case 'packages':
      return getCheapestPackage(price.packages)?.amount ?? null
    case 'contact':
      return null
  }
}

function getCheapestPackage<T extends { amount: number }>(packages: T[]): T | undefined {
  return packages.reduce<T | undefined>(
    (cheapest, pkg) => (!cheapest || pkg.amount < cheapest.amount ? pkg : cheapest),
    undefined,
  )
}
