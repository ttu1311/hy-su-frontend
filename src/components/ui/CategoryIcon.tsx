import {
  Camera,
  Car,
  Flower2,
  Gift,
  Mic,
  Palette,
  Shirt,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import type { CategoryIconName } from '../../types'

// Dữ liệu chỉ lưu TÊN icon (chuỗi) – component này đổi tên thành icon thật.
const ICONS: Record<CategoryIconName, LucideIcon> = {
  flower: Flower2,
  sparkles: Sparkles,
  gift: Gift,
  car: Car,
  camera: Camera,
  mic: Mic,
  dress: Shirt,
  palette: Palette,
}

export function CategoryIcon({ name, className }: { name: CategoryIconName; className?: string }) {
  const Icon = ICONS[name]
  return <Icon className={className} aria-hidden="true" />
}
