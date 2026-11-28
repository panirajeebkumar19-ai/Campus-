import { useEffect, useMemo, useState } from 'react'
import { Clock, MapPin, Plus, BookOpen, CheckCircle2 } from 'lucide-react'
import { BUILDING_BY_ID } from '../data'
import { formatCountdown, timeToSeconds } from '../utils/time'
import AddClassModal from './AddClassModal'

export default function ScheduleView({ classes, onAddClass, onOpenBuilding }) {
  const [now, setNow] = useState(() => new Date())
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const nowSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()

  const sortedClasses = useMemo(() => {
    return [...classes].sort((a, b) => timeToSeconds(a.startTime) - timeToSeconds(b.startTime))
  }, [classes])

  const currentClass = useMemo(() => {
    return sortedClasses.find((cls) => {
      const start = timeToSeconds(cls.startTime)
      const end = timeToSeconds(cls.endTime)
      return nowSeconds >= start && nowSeconds < end
    })
  }, [sortedClasses, nowSeconds])

  const nextClass = useMemo(() => {
    return sortedClasses.find((cls) => timeToSeconds(cls.startTime) > nowSeconds)
  }, [sortedClasses, nowSeconds])

  const secondsToNext = nextClass ? timeToSeconds(nextClass.startTime) - nowSeconds : 0
  const secondsLeftCurrent = currentClass ? timeToSeconds(currentClass.endTime) - nowSeconds : 0

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[#0F172A] tracking-tight">Smart Class Schedule</h2>
          <p className="text-sm text-[#64748B] mt-0.5">
            {now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })} ·{' '}
            <span className="tabular-nums">
              {now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium shadow-sm hover:opacity-95 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          <span>Add Quick Class</span>
        </button>
      </div>

      {/* Current / Next Lecture Highlight Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div
          style={
            currentClass
              ? { background: 'linear-gradient(135deg, #FFFFFF, #F0FDFA)' }
              : undefined
          }
          className={`lg:col-span-2 bg-[#FFFFFF] rounded-xl p-5 shadow-sm flex flex-col justify-between border ${
            currentClass ? 'border-[#99F6E4]' : 'border-[#E2E8F0]/80'
          }`}
        >
          {currentClass ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#FFFFFF] text-[#0D9488] border border-[#99F6E4]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
                  In Progress Now
                </span>
                <span className="text-xs font-medium text-[#64748B] tabular-nums">
                  Ends in {formatCountdown(secondsLeftCurrent)}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                  {currentClass.code}
                </p>
                <h3 className="text-lg font-semibold text-[#0F172A] mt-0.5">{currentClass.title}</h3>
                <p className="text-sm text-[#475569] mt-1">{currentClass.instructor}</p>
              </div>
              <div className="mt-4 pt-3.5 border-t border-[#E2E8F0]/80 flex flex-wrap items-center gap-4 text-xs text-[#475569]">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#64748B]" />
                  {currentClass.startTime} – {currentClass.endTime}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenBuilding(currentClass.buildingId)}
                  className="inline-flex items-center gap-1.5 text-[#0D9488] hover:underline font-medium"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {BUILDING_BY_ID[currentClass.buildingId]?.name} · Room {currentClass.room}
                </button>
              </div>
            </>
          ) : nextClass ? (
            <>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#F0FDFA] text-[#0D9488] border border-[#99F6E4]">
                  Next Class
                </span>
                <span className="text-xs text-[#64748B] tabular-nums">
                  {nextClass.startTime} – {nextClass.endTime}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                  {nextClass.code}
                </p>
                <h3 className="text-lg font-semibold text-[#0F172A] mt-0.5">{nextClass.title}</h3>
                <p className="text-sm text-[#475569] mt-1">{nextClass.instructor}</p>
              </div>
              <div className="mt-4 pt-3.5 border-t border-[#E2E8F0]/80 flex items-center gap-4 text-xs text-[#475569]">
                <button
                  type="button"
                  onClick={() => onOpenBuilding(nextClass.buildingId)}
                  className="inline-flex items-center gap-1.5 text-[#0D9488] hover:underline font-medium"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {BUILDING_BY_ID[nextClass.buildingId]?.name} · Room {nextClass.room}
                </button>
              </div>
            </>
          ) : (
            <div className="py-4 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#0D9488] shrink-0" />
              <div>
                <h3 className="text-base font-semibold text-[#0F172A]">All classes completed for today</h3>
                <p className="text-sm text-[#64748B]">Add a quick study session or check evening campus events.</p>
              </div>
            </div>
          )}
        </div>

        {/* Countdown Card */}
        <div className="bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Countdown to Next Lecture
            </p>
            <p className="text-3xl font-semibold text-[#0F172A] mt-3 tabular-nums tracking-tight">
              {nextClass ? formatCountdown(secondsToNext) : '00m 00s'}
            </p>
          </div>
          {nextClass ? (
            <div className="mt-4 pt-3.5 border-t border-[#E2E8F0]/80">
              <p className="text-sm font-medium text-[#0F172A] truncate">{nextClass.title}</p>
              <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                Starts at {nextClass.startTime} · Room {nextClass.room}
              </p>
            </div>
          ) : (
            <p className="text-xs text-[#64748B] mt-4 pt-3.5 border-t border-[#E2E8F0]/80">
              No upcoming lectures remaining today.
            </p>
          )}
        </div>
      </div>

      {/* Today's Timeline */}
      <div className="bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5">
        <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]/80">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#0D9488]" />
            <h3 className="text-sm font-semibold text-[#0F172A]">Today&apos;s Timeline</h3>
          </div>
          <span className="text-xs text-[#64748B]">{sortedClasses.length} sessions</span>
        </div>

        <div className="mt-4 space-y-3">
          {sortedClasses.map((cls) => {
            const end = timeToSeconds(cls.endTime)
            const isCurrent = currentClass?.id === cls.id
            const isNext = !isCurrent && nextClass?.id === cls.id
            const isPast = nowSeconds >= end
            const buildingName = BUILDING_BY_ID[cls.buildingId]?.name || cls.buildingId

            return (
              <div
                key={cls.id}
                className="flex flex-col sm:flex-row sm:items-stretch gap-3 sm:gap-4"
              >
                <div className="sm:w-28 shrink-0 flex sm:flex-col justify-between sm:justify-start pt-1">
                  <span className="text-sm font-semibold text-[#0F172A] tabular-nums">{cls.startTime}</span>
                  <span className="text-xs text-[#64748B] tabular-nums">{cls.endTime}</span>
                </div>

                <div className="hidden sm:flex flex-col items-center pt-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full border-2 ${
                      isCurrent
                        ? 'bg-[#0D9488] border-[#0D9488]'
                        : isNext
                          ? 'bg-[#FFFFFF] border-[#0D9488]'
                          : 'bg-[#FFFFFF] border-[#CBD5E1]'
                    }`}
                  />
                  <span className="w-px flex-1 bg-[#E2E8F0] mt-1.5" />
                </div>

                <div
                  style={
                    isCurrent
                      ? { background: 'linear-gradient(135deg, #FFFFFF, #F0FDFA)' }
                      : undefined
                  }
                  className={`flex-1 rounded-xl border p-4 transition-colors ${
                    isCurrent
                      ? 'border-[#0D9488] shadow-sm'
                      : isNext
                        ? 'bg-[#FFFFFF] border-[#0D9488]/70 shadow-sm'
                        : isPast
                          ? 'bg-[#F8FAFC] border-[#E2E8F0]/80 opacity-75'
                          : 'bg-[#FFFFFF] border-[#E2E8F0]/80 shadow-sm'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-[#0D9488]">{cls.code}</span>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#0D9488] text-white">
                            Current
                          </span>
                        )}
                        {isNext && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F0FDFA] text-[#0D9488] border border-[#99F6E4]">
                            Up Next
                          </span>
                        )}
                        {isPast && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#E2E8F0] text-[#475569]">
                            Completed
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-semibold text-[#0F172A] mt-1">{cls.title}</h4>
                      <p className="text-xs text-[#64748B] mt-0.5">{cls.instructor}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#FFFFFF] border border-[#E2E8F0] text-[#0F172A]">
                        Room {cls.room}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenBuilding(cls.buildingId)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:border-[#0D9488] hover:text-[#0D9488] transition-colors"
                      >
                        <MapPin className="w-3 h-3" />
                        {buildingName}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {isModalOpen && (
        <AddClassModal onClose={() => setIsModalOpen(false)} onSave={onAddClass} />
      )}
    </div>
  )
}
