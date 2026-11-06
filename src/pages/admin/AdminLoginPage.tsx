import { zodResolver } from '@hookform/resolvers/zod'
import { CircleAlert, LoaderCircle, LockKeyhole } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import type { LoginRedirectState } from '../../components/auth/RequireAuth'
import { Input } from '../../components/ui/form/controls'
import { FormField } from '../../components/ui/form/FormField'
import { Logo } from '../../components/ui/Logo'
import { BUSINESS } from '../../constants/business'
import { useAuth } from '../../hooks/useAuth'
import { adminApi } from '../../services/api'
import { loginSchema, type LoginFormValues } from '../../validation/loginSchema'

/** Chỉ cho quay về đường dẫn trong khu quản trị (tránh bị lợi dụng chuyển hướng ra trang lạ) */
function safeRedirect(from: string | undefined): string {
  return from?.startsWith('/quan-tri') && !from.startsWith('/quan-tri/dang-nhap')
    ? from
    : '/quan-tri'
}

/** /quan-tri/dang-nhap */
export function AdminLoginPage() {
  const { session, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = safeRedirect((location.state as LoginRedirectState | null)?.from)
  const [loginError, setLoginError] = useState<string | null>(null)
  const demoHint = adminApi.getDemoAccountHint()

  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  // Đã đăng nhập rồi mà vào trang này → đi thẳng vào trong
  if (session) return <Navigate to={redirectTo} replace />

  async function onValid(values: LoginFormValues) {
    setLoginError(null)
    try {
      await login(values.email, values.password)
      navigate(redirectTo, { replace: true })
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Đăng nhập không thành công.')
      setFocus('password')
    }
  }

  return (
    <div className="bg-blush/40 flex min-h-dvh items-center justify-center px-4 py-10">
      <title>{`Đăng nhập quản trị – ${BUSINESS.name}`}</title>
      <meta name="robots" content="noindex, nofollow" />

      <main className="border-line w-full max-w-md rounded-3xl border bg-white p-6 shadow-sm md:p-8">
        <Logo />
        <h1 className="mt-6 flex items-center gap-2 text-2xl font-bold">
          <LockKeyhole className="text-primary size-6" aria-hidden="true" />
          Đăng nhập quản trị
        </h1>

        <form
          onSubmit={(event) => handleSubmit(onValid)(event)}
          noValidate
          className="mt-6 space-y-5"
        >
          {loginError && (
            <p
              role="alert"
              className="border-danger/30 bg-danger/5 text-danger flex items-start gap-2 rounded-xl border p-3 text-sm"
            >
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {loginError}
            </p>
          )}

          <FormField label="Email" required error={errors.email?.message}>
            {(field) => (
              <Input {...field} {...register('email')} type="email" autoComplete="username" />
            )}
          </FormField>
          <FormField label="Mật khẩu" required error={errors.password?.message}>
            {(field) => (
              <Input
                {...field}
                {...register('password')}
                type="password"
                autoComplete="current-password"
              />
            )}
          </FormField>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary hover:bg-primary-dark inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full font-semibold text-white disabled:opacity-70"
          >
            {isSubmitting && <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />}
            {isSubmitting ? 'Đang đăng nhập…' : 'Đăng nhập'}
          </button>
        </form>

        {/* Chỉ hiện khi chạy `npm run dev` – bản build để deploy sẽ không có khung này */}
        {demoHint && (
          <div className="border-gold/50 bg-cream mt-6 rounded-xl border border-dashed p-4 text-sm">
            <p className="font-semibold">Tài khoản demo (chỉ hiện khi chạy dev)</p>
            <p className="text-muted mt-1">
              Email: <code>{demoHint.email}</code>
              <br />
              Mật khẩu: <code>{demoHint.password}</code>
            </p>
            <p className="text-muted mt-2 text-xs">
              Đăng nhập giả lập, không an toàn – xem README trước khi dùng thật.
            </p>
          </div>
        )}

        <Link to="/" className="text-muted hover:text-primary mt-6 inline-block text-sm underline">
          ← Về trang web
        </Link>
      </main>
    </div>
  )
}
