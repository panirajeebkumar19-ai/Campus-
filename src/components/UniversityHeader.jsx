import { LogOut, ShieldCheck, Box } from 'lucide-react'

const SUB_NAV_ITEMS = [
  { id: 'home', label: 'Overview' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'events', label: 'Events' },
  { id: 'lost-found', label: 'Lost & Found' },
  { id: 'canteen', label: 'Canteen' },
  { id: 'budget', label: 'Hostel Budget' },
  { id: 'campus-3d', label: '3D Campus' },
]

export default function UniversityHeader({
  activeView,
  onSelectView,
  studentSession,
  onOpenLogin,
  onLogout,
  rsvpCount,
  pendingSplitsCount,
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF] shadow-sm">
      {/* Tier 1: Official University Identity Bar with warm-gold bottom rule */}
      <div className="border-b border-[#EAB308]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectView('home')}
            className="flex items-center gap-3 text-left min-w-0 group"
          >
            <img
              src="/soa-logo.png"
              alt="Siksha 'O' Anusandhan Emblem"
              className="w-10 h-10 rounded-full object-cover border border-[#E2E8F0] bg-white shrink-0"
            />
            <span className="h-7 w-px bg-[#CBD5E1] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <span className="block font-serif-univ text-lg sm:text-2xl font-semibold text-[#0F172A] tracking-tight truncate group-hover:text-[#0D9488] transition-colors">
                Siksha &apos;O&apos; Anusandhan | ITER
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2.5 shrink-0">
            {studentSession ? (
              <>
                <div className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                  <span className="font-medium text-[#0F172A]">
                    Welcome — {studentSession.fullName}
                  </span>
                  <span className="font-mono text-[#64748B]">({studentSession.regId})</span>
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E2E8F0] text-xs font-medium text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectView('campus-3d')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] text-xs font-semibold uppercase tracking-wider shadow-sm transition-colors"
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>3D Campus</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onSelectView('campus-3d')}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E2E8F0] text-[#0F172A] hover:border-[#0D9488] hover:text-[#0D9488] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <span>3D Campus</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] text-xs font-semibold uppercase tracking-wider shadow-sm transition-colors"
                >
                  Student Login
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Tier 2: Clean Horizontal Portal Sub-Navigation */}
      <nav
        className="bg-[#FFFFFF] border-b border-[#E2E8F0]"
        aria-label="Campus portal sections"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-1 sm:gap-2">
            {SUB_NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id
              let countTag = null
              if (item.id === 'events' && rsvpCount > 0) countTag = rsvpCount
              if (item.id === 'budget' && pendingSplitsCount > 0) countTag = pendingSplitsCount

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectView(item.id)}
                  className={`relative px-3 sm:px-4 py-3 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#0D9488] border-[#0D9488]'
                      : 'text-[#475569] border-transparent hover:text-[#0F172A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {countTag !== null && (
                    <span
                      className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        isActive
                          ? 'bg-[#F0FDFA] text-[#0D9488] border border-[#99F6E4]'
                          : 'bg-[#F1F5F9] text-[#475569]'
                      }`}
                    >
                      {countTag}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {studentSession && (
            <span className="md:hidden text-[11px] font-medium text-[#0D9488] whitespace-nowrap py-2">
              Welcome — {studentSession.fullName}
            </span>
          )}
        </div>
      </nav>
    </header>
  )
}
