import { describe, expect, it } from 'vitest'
import { createSession, isSessionValid, SESSION_DURATION_MS, verifyCredentials } from './auth'

const account = { email: 'admin@dinhnui.example', password: 'mat-khau-dung' }

describe('verifyCredentials', () => {
  it('đúng email và mật khẩu', () => {
    expect(
      verifyCredentials({ email: 'admin@dinhnui.example', password: 'mat-khau-dung' }, account),
    ).toBe(true)
  })

  it('email không phân biệt hoa/thường, bỏ khoảng trắng thừa', () => {
    expect(
      verifyCredentials({ email: '  Admin@DINHNUI.example ', password: 'mat-khau-dung' }, account),
    ).toBe(true)
  })

  it('sai mật khẩu (kể cả chỉ khác hoa/thường)', () => {
    expect(verifyCredentials({ email: account.email, password: 'MAT-KHAU-DUNG' }, account)).toBe(
      false,
    )
    expect(verifyCredentials({ email: account.email, password: '' }, account)).toBe(false)
  })

  it('sai email hoặc để trống', () => {
    expect(
      verifyCredentials({ email: 'khach@dinhnui.example', password: account.password }, account),
    ).toBe(false)
    expect(verifyCredentials({ email: '', password: account.password }, account)).toBe(false)
  })
})

describe('phiên đăng nhập', () => {
  const now = new Date('2026-11-06T08:00:00Z')
  const session = createSession({ email: account.email, name: 'Chủ' }, now)

  it('hết hạn sau 7 ngày', () => {
    expect(Date.parse(session.expiresAt) - now.getTime()).toBe(SESSION_DURATION_MS)
  })

  it('còn hạn thì hợp lệ, quá hạn thì không', () => {
    expect(isSessionValid(session, new Date('2026-11-12T08:00:00Z'))).toBe(true)
    expect(isSessionValid(session, new Date('2026-11-14T08:00:00Z'))).toBe(false)
  })

  it('dữ liệu hỏng/thiếu trường thì không hợp lệ', () => {
    expect(isSessionValid(null, now)).toBe(false)
    expect(isSessionValid('abc', now)).toBe(false)
    expect(isSessionValid({ email: 'x' }, now)).toBe(false)
    expect(isSessionValid({ ...session, expiresAt: 'không-phải-ngày' }, now)).toBe(false)
  })
})
