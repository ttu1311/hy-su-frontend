/**
 * Ảnh minh hoạ lấy từ picsum.photos. `seed` cố định nên mỗi lần tải vẫn ra đúng ảnh đó.
 * Lưu ý: đây là ảnh ngẫu nhiên, KHÔNG phải ảnh cưới thật. Khi có ảnh thật,
 * đặt vào public/images/ và thay đường dẫn trong các file data.
 */
export function picsum(seed: string, width: number, height: number): string {
  return `https://picsum.photos/seed/hysu-${seed}/${width}/${height}`
}
