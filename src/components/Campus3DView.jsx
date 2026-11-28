import { useMemo, useState } from 'react'
import {
  BookOpen,
  Calendar,
  MapPin,
  PackageSearch,
  RotateCcw,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react'
import { BUILDINGS, BUILDING_BY_ID } from '../data'
import CampusSceneCanvas from '../three/CampusSceneCanvas'

export default function Campus3DView({
  classes,
  events,
  lostFound,
  selectedBuildingId,
  onSelectBuilding,
  onOpenCanteen,
  onOpenBudget,
}) {
  const [hoveredId, setHoveredId] = useState(null)
  const [resetSignal, setResetSignal] = useState(0)

  const buildingStats = useMemo(() => {
    const stats = {}
    for (const b of BUILDINGS) {
      const bClasses = classes.filter((c) => c.buildingId === b.id)
      const bEvents = events.filter((e) => e.buildingId === b.id)
      const bItems = lostFound.filter((i) => i.buildingId === b.id)
      stats[b.id] = {
        classes: bClasses,
        events: bEvents,
        items: bItems,
        total: bClasses.length + bEvents.length + bItems.length,
      }
    }
    return stats
  }, [classes, events, lostFound])

  const activeBuilding = BUILDING_BY_ID[selectedBuildingId] || BUILDINGS[1]
  const activeStats = buildingStats[activeBuilding.id] || { classes: [], events: [], items: [] }
  const isCanteen = activeBuilding.id === 'campus-canteen'
  const isHostel = activeBuilding.id.startsWith('bh-')

  return (
    <div className="space-y-5">
      {/* Header + Quick Building Pills */}
      <div className="flex flex-col gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[#0F172A] tracking-tight">Interactive 3D Campus</h2>
          <p className="text-sm text-[#64748B] mt-0.5">
            Click any building on the matte model to inspect live classes, events, and lost items.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {BUILDINGS.map((b) => {
            const selected = b.id === activeBuilding.id
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectBuilding(b.id)}
                style={
                  selected
                    ? { background: 'linear-gradient(135deg, #0F766E, #0D9488)' }
                    : undefined
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  selected
                    ? 'text-white border-[#0D9488] shadow-sm'
                    : 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:border-[#0D9488] hover:text-[#0F172A]'
                }`}
              >
                {b.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* 3D Canvas + Spot Inspector Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-8 bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 border-b border-[#E2E8F0]/80 flex items-center justify-between text-xs text-[#64748B]">
            <span>
              Drag to orbit · Scroll to zoom ·{' '}
              <span className="text-[#0F172A] font-medium">
                {hoveredId ? `Click to inspect ${BUILDING_BY_ID[hoveredId]?.name}` : 'Select a landmark'}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setResetSignal((n) => n + 1)}
              className="inline-flex items-center gap-1 text-[#475569] hover:text-[#0D9488] font-medium"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset View</span>
            </button>
          </div>

          <CampusSceneCanvas
            selectedBuildingId={selectedBuildingId}
            buildingStats={buildingStats}
            onSelectBuilding={onSelectBuilding}
            onHoverChange={setHoveredId}
            resetSignal={resetSignal}
          />
        </div>

        {/* Building Inspector Panel */}
        <div className="xl:col-span-4 bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 flex flex-col gap-5">
          <div className="pb-4 border-b border-[#E2E8F0]/80">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F0FDFA] text-[#0D9488] border border-[#99F6E4]">
                <MapPin className="w-3 h-3" />
                {activeBuilding.zone}
              </span>
              <span className="text-xs font-semibold text-[#64748B]">{activeBuilding.shortCode}</span>
            </div>
            <h3 className="text-lg font-semibold text-[#0F172A] mt-2.5">{activeBuilding.name}</h3>
            <p className="text-xs text-[#475569] mt-1 leading-relaxed">{activeBuilding.description}</p>

            {isCanteen && onOpenCanteen && (
              <button
                type="button"
                onClick={onOpenCanteen}
                style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
                className="mt-3.5 w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-white text-xs font-medium shadow-sm hover:opacity-95 transition-opacity"
              >
                <UtensilsCrossed className="w-3.5 h-3.5" />
                <span>View Menu</span>
              </button>
            )}

            {isHostel && onOpenBudget && (
              <button
                type="button"
                onClick={() => onOpenBudget(activeBuilding.id)}
                style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
                className="mt-3.5 w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-white text-xs font-medium shadow-sm hover:opacity-95 transition-opacity"
              >
                <Wallet className="w-3.5 h-3.5" />
                <span>Open Hostel Budget</span>
              </button>
            )}
          </div>

          <section>
            <div className="flex items-center justify-between mb-2">
              <h4 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <BookOpen className="w-3.5 h-3.5 text-[#0D9488]" />
                Classes ({activeStats.classes.length})
              </h4>
            </div>
            {activeStats.classes.length === 0 ? (
              <p className="text-xs text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0]/80 rounded-lg px-3 py-2.5">
                No classes scheduled at this spot today.
              </p>
            ) : (
              <div className="space-y-2">
                {activeStats.classes.map((cls) => (
                  <div
                    key={cls.id}
                    className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]/80 flex items-start justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#0D9488]">{cls.code}</p>
                      <p className="text-sm font-medium text-[#0F172A]">{cls.title}</p>
                      <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                        {cls.startTime} – {cls.endTime} · Room {cls.room}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="flex items-center justify-between mb-2">
              <h4 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
                Events ({activeStats.events.length})
              </h4>
            </div>
            {activeStats.events.length === 0 ? (
              <p className="text-xs text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0]/80 rounded-lg px-3 py-2.5">
                No upcoming events posted here.
              </p>
            ) : (
              <div className="space-y-2">
                {activeStats.events.map((evt) => (
                  <div key={evt.id} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]/80">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#475569]">{evt.category}</span>
                      {evt.rsvped && (
                        <span className="text-[11px] font-medium text-[#0D9488]">Going</span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-[#0F172A] mt-0.5">{evt.title}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {evt.time} · {evt.locationDetail}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="flex items-center justify-between mb-2">
              <h4 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <PackageSearch className="w-3.5 h-3.5 text-[#0D9488]" />
                Lost &amp; Found ({activeStats.items.length})
              </h4>
            </div>
            {activeStats.items.length === 0 ? (
              <p className="text-xs text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0]/80 rounded-lg px-3 py-2.5">
                No lost or found reports at this location.
              </p>
            ) : (
              <div className="space-y-2">
                {activeStats.items.map((item) => (
                  <div key={item.id} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]/80">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${
                          item.status === 'Found'
                            ? 'bg-[#F0FDFA] text-[#0D9488] border-[#99F6E4]'
                            : 'bg-[#FFFFFF] text-[#0F172A] border-[#CBD5E1]'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-[11px] text-[#64748B]">{item.reportedAt}</span>
                    </div>
                    <p className="text-sm font-medium text-[#0F172A] mt-1">{item.title}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">{item.locationSpotted}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
