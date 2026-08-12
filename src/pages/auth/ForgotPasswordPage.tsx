import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Mail, AlertCircle, CheckCircle2, ArrowLeft } from 'lucide-react'

export function ForgotPasswordPage() {
  const { resetPassword } = useAuth()

  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(false)
    setLoading(true)
    const { error } = await resetPassword(email)
    setLoading(false)
    if (error) {
      setError(error)
    } else {
      setSuccess(true)
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-[#07101d] px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#7c3aed]/8 blur-[120px]" />
      </div>

      <div className="relative w-full max-w-[400px]">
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
          <h1 className="text-xl mt-6">Reset password</h1>
          <p className="text-[#8fa0b7] text-xs mt-1">We'll send you a reset link</p>
        </div>

        {success ? (
          <div className="text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#22c55e]/10 grid place-items-center mx-auto">
              <CheckCircle2 className="w-7 h-7 text-[#22c55e]" />
            </div>
            <p className="text-[#4ade80] text-sm">Check your email for a reset link.</p>
            <Link to="/login" className="inline-flex items-center gap-1.5 text-[#a855f7] hover:text-[#c084fc] text-[11px] font-bold">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to login
            </Link>
          </div>
        ) : (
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

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-[10px] bg-gradient-to-r from-[#8b5cf6] to-[#5b21b6] text-white text-[12px] font-bold flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(124,58,237,.22)] disabled:opacity-50 transition-opacity"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>

            <Link to="/login" className="flex items-center justify-center gap-1.5 text-[#8fa0b7] hover:text-white text-[11px]">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to login
            </Link>
          </form>
        )}
      </div>
    </div>
  )
}
