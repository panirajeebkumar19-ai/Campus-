import { useMemo, useState } from 'react'
import { Calendar, Check, MapPin, Users } from 'lucide-react'
import { BUILDING_BY_ID } from '../data'

const CATEGORIES = ['All', 'Tech', 'Sports', 'Clubs']

export default function EventsView({ events, onToggleRsvp, onOpenBuilding }) {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const counts = useMemo(() => {
    const result = { All: events.length, Tech: 0, Sports: 0, Clubs: 0 }
    for (const evt of events) {
      if (result[evt.category] !== undefined) {
        result[evt.category] += 1
      }
    }
    return result
  }, [events])

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'All') return events
    return events.filter((evt) => evt.category === selectedCategory)
  }, [events, selectedCategory])

  return (
    <div className="space-y-6">
      {/* Header & Filter Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-[#0F172A] tracking-tight">Event Alerts</h2>
          <p className="text-sm text-[#64748B] mt-0.5">
            Upcoming student sessions, tournaments, and club meetups across campus.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1.5 bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-lg p-1">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                style={
                  active
                    ? { background: 'linear-gradient(135deg, #0F766E, #0D9488)' }
                    : undefined
                }
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  active
                    ? 'text-white shadow-sm'
                    : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                }`}
              >
                {category} <span className="opacity-80">({counts[category]})</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredEvents.map((evt) => {
          const buildingName = BUILDING_BY_ID[evt.buildingId]?.name || evt.buildingId

          return (
            <article
              key={evt.id}
              className="bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">
                    {evt.category}
                  </span>
                  <span className="text-xs text-[#64748B]">{evt.organizer}</span>
                </div>

                <h3 className="text-base font-semibold text-[#0F172A] mt-3">{evt.title}</h3>
                <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">{evt.description}</p>

                <div className="mt-4 space-y-2 text-xs text-[#475569]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                    <span className="tabular-nums">{evt.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                    <button
                      type="button"
                      onClick={() => onOpenBuilding(evt.buildingId)}
                      className="text-[#0D9488] font-medium hover:underline text-left"
                    >
                      {buildingName} · {evt.locationDetail}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E2E8F0]/80 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B] tabular-nums">
                  <Users className="w-3.5 h-3.5" />
                  {evt.attendees} attending
                </span>

                <button
                  type="button"
                  onClick={() => onToggleRsvp(evt.id)}
                  style={
                    evt.rsvped
                      ? { background: 'linear-gradient(135deg, #0F766E, #0D9488)' }
                      : undefined
                  }
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    evt.rsvped
                      ? 'text-white border-[#0D9488] shadow-sm hover:opacity-95'
                      : 'bg-[#FFFFFF] text-[#0F172A] border-[#CBD5E1] hover:border-[#0D9488] hover:text-[#0D9488]'
                  }`}
                >
                  {evt.rsvped ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Going</span>
                    </>
                  ) : (
                    <span>RSVP</span>
                  )}
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
