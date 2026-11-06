import type { PriceUnit } from '../types'

/** Nhãn hiển thị cho đơn vị giá: "3.500.000 đ / cổng" */
export const PRICE_UNIT_LABELS: Record<PriceUnit, string> = {
  event: 'tiệc',
  ceremony: 'lễ',
  gate: 'cổng',
  hour: 'giờ',
  session: 'buổi',
  table: 'bàn',
  set: 'bộ',
  tray_set: 'bộ tráp',
  day: 'ngày',
  trip: 'chuyến',
  person: 'người',
  sqm: 'm²',
}
