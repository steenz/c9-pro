import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react'

export function LoginPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/dashboard'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error } = await signIn(email, password)
    setLoading(false)
    if (error) {
      setError(error)
    } else {
      navigate(from, { replace: true })
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-[#07101d] px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#7c3aed]/8 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[#06b6d4]/6 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-[400px]">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 mb-2">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] grid place-items-center font-black text-sm shadow-[0_0_24px_rgba(124,58,237,.35)]">
              C9
            </div>
            <div className="text-left">
              <strong className="text-lg block">C9 PRO</strong>
              <small className="text-[10px] text-[#8fa0b7]">Creator OS</small>
            </div>
          </div>
          <h1 className="text-xl mt-6">Welcome back</h1>
          <p className="text-[#8fa0b7] text-xs mt-1">Sign in to your creator workspace</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-lg px-3 py-2.5">
              <AlertCircle className="w-4 h-4 text-[#ef4444] flex-shrink-0" />
              <span className="text-[#f87171] text-[11px]">{error}</span>
            </div>
          )}

          <div>
            <label className="text-[10px] text-[#8fa0b7] block mb-1.5">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#708198]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoFocus
                className="c9-auth-input"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] text-[#8fa0b7] block mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#708198]" />
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="c9-auth-input pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#708198] hover:text-white"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-[10px] text-[#a855f7] hover:text-[#c084fc]">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-[10px] bg-gradient-to-r from-[#8b5cf6] to-[#5b21b6] text-white text-[12px] font-bold flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(124,58,237,.22)] disabled:opacity-50 transition-opacity"
          >
            {loading ? 'Signing in...' : <>Sign In <ArrowRight className="w-4 h-4" /></>}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-[#8fa0b7] text-[11px] mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#a855f7] hover:text-[#c084fc] font-bold">
            Create one
          </Link>
        </p>
      </div>
    </div>
  )
}
