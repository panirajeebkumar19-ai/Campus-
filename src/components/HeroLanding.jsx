import { ArrowRight, CalendarClock, MapPin, ShieldCheck, UtensilsCrossed, Wallet } from 'lucide-react'
import { BUILDING_BY_ID, CANTEEN_CROWD_LEVELS } from '../data'

export default function HeroLanding({
  studentSession,
  nextClass,
  eventsCount,
  lostFoundCount,
  crowdLevel,
  pendingSplitsCount,
  onSelectView,
  onOpenLogin,
}) {
  const activeCrowd = CANTEEN_CROWD_LEVELS[crowdLevel] || CANTEEN_CROWD_LEVELS.moderate

  return (
    <div>
      {/* Full-Bleed ITER Gate Hero Banner */}
      <section className="relative w-full min-h-[470px] sm:min-h-[540px] flex items-center justify-center overflow-hidden border-b border-[#E2E8F0]">
        <img
          src="/soa-gate.jpg"
          alt="ITER, Siksha 'O' Anusandhan Main Gate"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.58)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-14 text-center flex flex-col items-center">
          {/* Circular White-Bordered Emblem Badge */}
          <div className="p-2 rounded-full border border-white/60 bg-white/10 backdrop-blur-[2px]">
            <div className="w-28 h-28 rounded-full bg-white p-1.5 shadow-lg">
              <img
                src="/soa-logo.png"
                alt="Siksha 'O' Anusandhan Emblem"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>

          <p className="mt-5 text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-white/95">
            ITER • CAMPUS BUDDY PORTAL
          </p>

          <h1 className="mt-2 font-serif-univ text-2xl sm:text-4xl font-semibold text-white tracking-tight">
            {studentSession
              ? `Welcome — ${studentSession.fullName}`
              : "Siksha 'O' Anusandhan Student Companion"}
          </h1>

          {studentSession && (
            <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/40 text-xs font-medium text-white backdrop-blur-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#5EEAD4]" />
              <span>Verified ID · {studentSession.regId}</span>
            </div>
          )}

          {/* 3 Sleek Translucent Pill Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onSelectView('campus-3d')}
              style={{ border: '1px solid rgba(255, 255, 255, 0.75)' }}
              className="px-6 py-2.5 rounded-full bg-[#0F172A]/40 text-white text-xs font-semibold uppercase tracking-wider backdrop-blur-xs hover:bg-white hover:text-[#0F172A] transition-colors"
            >
              Explore 3D Campus
            </button>

            <button
              type="button"
              onClick={() => onSelectView('schedule')}
              style={{ border: '1px solid rgba(255, 255, 255, 0.75)' }}
              className="px-6 py-2.5 rounded-full bg-[#0F172A]/40 text-white text-xs font-semibold uppercase tracking-wider backdrop-blur-xs hover:bg-white hover:text-[#0F172A] transition-colors"
            >
              Today&apos;s Schedule
            </button>

            <button
              type="button"
              onClick={() => (studentSession ? onSelectView('lost-found') : onOpenLogin())}
              style={{ border: '1px solid rgba(255, 255, 255, 0.75)' }}
              className="px-6 py-2.5 rounded-full bg-[#0F172A]/40 text-white text-xs font-semibold uppercase tracking-wider backdrop-blur-xs hover:bg-white hover:text-[#0F172A] transition-colors"
            >
              {studentSession ? 'Lost & Found Hub' : 'Student Login'}
            </button>
          </div>
        </div>
      </section>

      {/* Portal Quick-Access Snapshot Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onSelectView('schedule')}
            className="text-left bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 hover:border-[#0D9488] transition-colors group"
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="w-4 h-4 text-[#0D9488]" />
                Next Lecture
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#0D9488]" />
            </div>
            <p className="text-sm font-semibold text-[#0F172A] mt-3 truncate">
              {nextClass ? nextClass.title : 'Schedule Clear'}
            </p>
            <p className="text-xs text-[#64748B] mt-1 tabular-nums truncate">
              {nextClass
                ? `${nextClass.startTime} · ${BUILDING_BY_ID[nextClass.buildingId]?.name}`
                : 'No upcoming lectures today'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('canteen')}
            className="text-left bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 hover:border-[#0D9488] transition-colors group"
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <UtensilsCrossed className="w-4 h-4 text-[#0D9488]" />
                Canteen Status
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#0D9488]" />
            </div>
            <p className="text-sm font-semibold text-[#0F172A] mt-3">{activeCrowd.label}</p>
            <p className="text-xs text-[#64748B] mt-1">{activeCrowd.waitText} · View daily menu</p>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('budget')}
            className="text-left bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 hover:border-[#0D9488] transition-colors group"
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-[#0D9488]" />
                Hostel Budget
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#0D9488]" />
            </div>
            <p className="text-sm font-semibold text-[#0F172A] mt-3">
              {pendingSplitsCount} Pending Splits
            </p>
            <p className="text-xs text-[#64748B] mt-1">BH 1–BH 5 pocket tracker</p>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('campus-3d')}
            className="text-left bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 hover:border-[#0D9488] transition-colors group"
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#0D9488]" />
                Campus Radar
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#0D9488]" />
            </div>
            <p className="text-sm font-semibold text-[#0F172A] mt-3">
              {eventsCount} Events · {lostFoundCount} Reports
            </p>
            <p className="text-xs text-[#64748B] mt-1">Inspect Library, Futsal &amp; BH 1–5</p>
          </button>
        </div>
      </section>
    </div>
  )
}
