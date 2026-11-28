import {
  CalendarClock,
  CalendarDays,
  PackageSearch,
  Box,
  Clock,
  LogOut,
  ShieldCheck,
  UtensilsCrossed,
  Wallet,
  GraduationCap,
} from 'lucide-react'
import { BUILDING_BY_ID } from '../data'

const NAV_ITEMS = [
  { id: 'schedule', label: 'Smart Schedule', icon: CalendarClock },
  { id: 'events', label: 'Event Alerts', icon: CalendarDays },
  { id: 'lost-found', label: 'Lost & Found', icon: PackageSearch },
  { id: 'canteen', label: 'Canteen & Eats', icon: UtensilsCrossed },
  { id: 'budget', label: 'Hostel Budget', icon: Wallet },
  { id: 'campus-3d', label: '3D Campus', icon: Box },
]

export default function Sidebar({
  activeView,
  onSelectView,
  nextClass,
  rsvpCount,
  lostFoundCount,
  pendingSplitsCount,
  studentSession,
  onLogout,
}) {
  return (
    <aside className="w-full md:w-64 md:shrink-0 bg-[#FFFFFF] border-b md:border-b-0 md:border-r border-[#E2E8F0]/80 shadow-sm flex flex-col justify-between">
      <div className="p-4 md:p-5">
        <div className="flex items-center justify-between gap-2 pb-4 md:pb-6 border-b border-[#E2E8F0]/80">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg text-white flex items-center justify-center shadow-sm"
              style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
            >
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-[#0F172A] leading-tight">Campus Buddy</h1>
              <p className="text-xs text-[#64748B]">Student Portal</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            title="Log out"
            className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>

        <nav className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-1.5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeView === item.id
            let badge = null
            if (item.id === 'events' && rsvpCount > 0) badge = `${rsvpCount} going`
            if (item.id === 'lost-found' && lostFoundCount > 0) badge = `${lostFoundCount}`
            if (item.id === 'budget' && pendingSplitsCount > 0) badge = `${pendingSplitsCount} open`

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                style={
                  isActive
                    ? { background: 'linear-gradient(135deg, #FFFFFF, #F0FDFA)' }
                    : undefined
                }
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border ${
                  isActive
                    ? 'text-[#0D9488] border-[#CCFBF1] shadow-sm'
                    : 'bg-transparent text-[#475569] border-transparent hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.85} />
                  <span className="truncate">{item.label}</span>
                </span>
                {badge && (
                  <span
                    className={`hidden md:inline-flex text-[11px] font-medium px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-[#FFFFFF] text-[#0D9488] border border-[#99F6E4]'
                        : 'bg-[#F1F5F9] text-[#475569]'
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="hidden md:flex flex-col gap-3 p-5 pt-0">
        <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]/80 p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Up Next</span>
          </div>
          {nextClass ? (
            <div className="mt-2">
              <p className="text-sm font-semibold text-[#0F172A] truncate">{nextClass.title}</p>
              <p className="text-xs text-[#475569] mt-0.5 tabular-nums">
                {nextClass.startTime} · {nextClass.room}
              </p>
              <p className="text-[11px] text-[#64748B] mt-0.5 truncate">
                {BUILDING_BY_ID[nextClass.buildingId]?.name}
              </p>
            </div>
          ) : (
            <p className="text-xs text-[#64748B] mt-2">No more classes scheduled today.</p>
          )}
        </div>

        {/* Verified Student Session Footer */}
        {studentSession && (
          <div className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#059669]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified ID
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] hover:text-[#0F172A] transition-colors"
              >
                <LogOut className="w-3 h-3" />
                <span>Logout</span>
              </button>
            </div>
            <p className="text-sm font-semibold text-[#0F172A] mt-1.5 truncate">
              Welcome — {studentSession.fullName}
            </p>
            <p className="text-xs text-[#64748B] font-mono mt-0.5 truncate">
              {studentSession.regId}
            </p>
          </div>
        )}
      </div>
    </aside>
  )
}
