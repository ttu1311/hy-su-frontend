import {
  Camera,
  Car,
  Flower2,
  Gift,
  Landmark,
  Mic,
  Music,
  Palette,
  Sparkles,
  Tent,
  type LucideIcon,
} from 'lucide-react'
import type { CategoryIconName } from '../../types'

// Dữ liệu chỉ lưu TÊN icon (chuỗi) – component này đổi tên thành icon thật.
const ICONS: Record<CategoryIconName, LucideIcon> = {
  flower: Flower2,
  altar: Landmark,
  sparkles: Sparkles,
  gift: Gift,
  tent: Tent,
  car: Car,
  camera: Camera,
  palette: Palette,
  mic: Mic,
  music: Music,
}

export function CategoryIcon({ name, className }: { name: CategoryIconName; className?: string }) {
  const Icon = ICONS[name]
  return <Icon className={className} aria-hidden="true" />
}
