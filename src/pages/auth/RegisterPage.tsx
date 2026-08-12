import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Mail, Lock, User, Eye, EyeOff, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react'

export function RegisterPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPass, setConfirmPass] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const passStrength = (() => {
    let score = 0
    if (password.length >= 8) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++
    return score
  })()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (password !== confirmPass) {
      setError('Passwords do not match')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setLoading(true)
    const { error } = await signUp(email, password, fullName)
    setLoading(false)

    if (error) {
      setError(error)
    } else {
      setSuccess('Account created! Check your email to verify, then sign in.')
      setTimeout(() => navigate('/login'), 3000)
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-[#07101d] px-4 py-8">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#7c3aed]/8 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[#06b6d4]/6 blur-[100px]" />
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
          <h1 className="text-xl mt-6">Create your account</h1>
          <p className="text-[#8fa0b7] text-xs mt-1">Join thousands of creators on C9 PRO</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-lg px-3 py-2.5">
              <AlertCircle className="w-4 h-4 text-[#ef4444] flex-shrink-0" />
              <span className="text-[#f87171] text-[11px]">{error}</span>
            </div>
          )}
          {success && (
            <div className="flex items-center gap-2 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-lg px-3 py-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#22c55e] flex-shrink-0" />
              <span className="text-[#4ade80] text-[11px]">{success}</span>
            </div>
          )}

          <div>
            <label className="text-[10px] text-[#8fa0b7] block mb-1.5">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#708198]" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                required
                autoFocus
                className="c9-auth-input"
              />
            </div>
          </div>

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
                placeholder="At least 8 characters"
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
            {password && (
              <div className="flex gap-1 mt-2">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full ${
                      i < passStrength
                        ? passStrength <= 1 ? 'bg-[#ef4444]' : passStrength <= 2 ? 'bg-[#f59e0b]' : passStrength <= 3 ? 'bg-[#06b6d4]' : 'bg-[#22c55e]'
                        : 'bg-[#1a2942]'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="text-[10px] text-[#8fa0b7] block mb-1.5">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#708198]" />
              <input
                type={showPass ? 'text' : 'password'}
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                placeholder="Re-enter password"
                required
                className="c9-auth-input"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-[10px] bg-gradient-to-r from-[#8b5cf6] to-[#5b21b6] text-white text-[12px] font-bold flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(124,58,237,.22)] disabled:opacity-50 transition-opacity"
          >
            {loading ? 'Creating account...' : <>Create Account <ArrowRight className="w-4 h-4" /></>}
          </button>
        </form>

        <p className="text-center text-[#8fa0b7] text-[11px] mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-[#a855f7] hover:text-[#c084fc] font-bold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
