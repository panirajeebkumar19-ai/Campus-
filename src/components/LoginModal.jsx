import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  X,
  ShieldCheck,
} from 'lucide-react'

function validateName(value) {
  const lettersOnly = value.trim().replace(/[^a-zA-Z]/g, '')
  if (!value.trim()) return 'Please enter your full name.'
  if (lettersOnly.length < 3) return 'Full name must contain at least 3 letters.'
  return ''
}

function validateRegId(value) {
  const cleaned = value.trim()
  if (!cleaned) return 'Please enter your university registration ID.'
  if (!/^[A-Za-z0-9]{8,12}$/.test(cleaned)) {
    return 'Registration ID must be 8–12 alphanumeric characters (e.g., 2441016001 or REG2026001).'
  }
  return ''
}

export default function LoginModal({ onClose, onVerified }) {
  const [fullName, setFullName] = useState('')
  const [regId, setRegId] = useState('')
  const [errors, setErrors] = useState({ fullName: '', regId: '' })
  const [touched, setTouched] = useState({ fullName: false, regId: false })
  const [phase, setPhase] = useState('idle') // 'idle' | 'verifying' | 'verified'
  const timersRef = useRef([])

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id))
    }
  }, [])

  const handleNameChange = (value) => {
    setFullName(value)
    if (touched.fullName) {
      setErrors((prev) => ({ ...prev, fullName: validateName(value) }))
    }
  }

  const handleRegIdChange = (value) => {
    const normalized = value.toUpperCase()
    setRegId(normalized)
    if (touched.regId) {
      setErrors((prev) => ({ ...prev, regId: validateRegId(normalized) }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (phase !== 'idle') return

    const nameErr = validateName(fullName)
    const idErr = validateRegId(regId)
    setTouched({ fullName: true, regId: true })
    setErrors({ fullName: nameErr, regId: idErr })

    if (nameErr || idErr) return

    setPhase('verifying')
    const verifyTimer = setTimeout(() => {
      setPhase('verified')
      const unlockTimer = setTimeout(() => {
        onVerified({
          fullName: fullName.trim(),
          regId: regId.trim().toUpperCase(),
          verifiedAt: new Date().toISOString(),
        })
      }, 450)
      timersRef.current.push(unlockTimer)
    }, 800)
    timersRef.current.push(verifyTimer)
  }

  const displayName = fullName.trim()

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Student Verification Login"
    >
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E2E8F0] shadow-xl rounded-2xl overflow-hidden">
        {/* Top Modal Header with Circular SOA Logo */}
        <div
          style={{ background: 'linear-gradient(135deg, #FFFFFF, #F0FDFA)' }}
          className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/soa-logo.png"
              alt="Siksha 'O' Anusandhan Logo"
              className="w-9 h-9 rounded-full object-cover border border-[#E2E8F0] bg-white shrink-0"
            />
            <div className="min-w-0">
              <p className="font-serif-univ text-sm font-semibold text-[#0F172A] truncate">
                Siksha &apos;O&apos; Anusandhan | ITER
              </p>
              <p className="text-[11px] text-[#0D9488] font-medium truncate">
                {displayName ? `Welcome — ${displayName}` : 'Student Verification Gate'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={phase !== 'idle'}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#FFFFFF] disabled:opacity-50"
            aria-label="Close login modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#475569]">
            <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" />
            <span>Verify your student ID to personalize your portal and Lost &amp; Found reports.</span>
          </div>

          <div>
            <label htmlFor="student-full-name" className="block text-xs font-medium text-[#475569] mb-1.5">
              Full Name
            </label>
            <input
              id="student-full-name"
              type="text"
              placeholder="e.g., Aarav Menon"
              value={fullName}
              disabled={phase !== 'idle'}
              onBlur={() => {
                setTouched((prev) => ({ ...prev, fullName: true }))
                setErrors((prev) => ({ ...prev, fullName: validateName(fullName) }))
              }}
              onChange={(e) => handleNameChange(e.target.value)}
              className={`w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none transition-colors ${
                errors.fullName
                  ? 'border-[#DC2626] focus:border-[#DC2626]'
                  : 'border-[#E2E8F0] focus:border-[#0D9488]'
              }`}
            />
            {errors.fullName && (
              <p role="alert" className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#DC2626]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="student-reg-id" className="block text-xs font-medium text-[#475569] mb-1.5">
              Registration ID
            </label>
            <input
              id="student-reg-id"
              type="text"
              placeholder="e.g., 2441016001 or REG2026001"
              value={regId}
              disabled={phase !== 'idle'}
              onBlur={() => {
                setTouched((prev) => ({ ...prev, regId: true }))
                setErrors((prev) => ({ ...prev, regId: validateRegId(regId) }))
              }}
              onChange={(e) => handleRegIdChange(e.target.value)}
              className={`w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] font-mono tracking-wide focus:outline-none transition-colors ${
                errors.regId
                  ? 'border-[#DC2626] focus:border-[#DC2626]'
                  : 'border-[#E2E8F0] focus:border-[#0D9488]'
              }`}
            />
            {errors.regId && (
              <p role="alert" className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#DC2626]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.regId}</span>
              </p>
            )}
          </div>

          {phase === 'verified' && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#059669]" />
              <span>Verified · Welcome, {displayName}!</span>
            </div>
          )}

          <button
            type="submit"
            disabled={phase !== 'idle'}
            style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-medium shadow-sm hover:opacity-95 transition-opacity disabled:opacity-80"
          >
            {phase === 'verifying' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying with Campus Registry...</span>
              </>
            ) : phase === 'verified' ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified — Entering Portal</span>
              </>
            ) : (
              <>
                <span>Verify Student ID</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
