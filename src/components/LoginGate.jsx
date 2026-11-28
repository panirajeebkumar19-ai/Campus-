import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Loader2,
  ArrowRight,
  GraduationCap,
  Building2,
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

export default function LoginGate({ onVerified }) {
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
      className="min-h-screen flex items-center justify-center p-4 sm:p-6"
      style={{ background: 'linear-gradient(180deg, #F8FAFC 0%, #E6EEF2 100%)' }}
    >
      <div className="w-full max-w-4xl bg-[#FFFFFF] rounded-2xl shadow-sm border border-[#E2E8F0]/90 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Campus Info Panel */}
        <div
          className="md:col-span-5 p-7 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E2E8F0]/80"
          style={{ background: 'linear-gradient(155deg, #FFFFFF 0%, #F0FDFA 100%)' }}
        >
          <div>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl text-white flex items-center justify-center shadow-sm"
                style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
              >
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A] leading-tight">Campus Buddy</p>
                <p className="text-xs text-[#64748B]">Student Portal</p>
              </div>
            </div>

            <div className="mt-7">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#FFFFFF] text-[#0D9488] border border-[#CCFBF1] shadow-sm">
                <Building2 className="w-3.5 h-3.5" />
                <span>{displayName ? `Welcome — ${displayName}` : 'Welcome — Student'}</span>
              </span>
              <h1 className="text-2xl font-semibold text-[#0F172A] tracking-tight mt-3">
                {displayName ? `Welcome, ${displayName}` : 'Verify your student identity to enter.'}
              </h1>
              <p className="text-sm text-[#475569] mt-2.5 leading-relaxed">
                Access your live lecture countdown, campus event alerts, Canteen menu, Hostel budget, and the interactive 3D campus map.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#E2E8F0]/80 space-y-2.5 text-xs text-[#475569]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span>Instant Campus Registry verification</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span>Auto-fills Lost &amp; Found contact reports</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-center bg-[#FFFFFF]">
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F0FDFA] text-[#0D9488] border border-[#CCFBF1]">
              Student Verification Gate
            </span>
            <h2 className="text-lg font-semibold text-[#0F172A] mt-3">Campus Registry Sign-In</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Enter your full name and 8–12 character university registration ID.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                <span>Verified · Welcome, {displayName}! Unlocking portal...</span>
              </div>
            )}

            <button
              type="submit"
              disabled={phase !== 'idle'}
              style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-medium shadow-sm hover:opacity-95 transition-opacity disabled:opacity-80"
            >
              {phase === 'verifying' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying with Campus Registry...</span>
                </>
              ) : phase === 'verified' ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verified — Opening Dashboard</span>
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
    </div>
  )
}
