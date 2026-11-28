import { useMemo, useState } from 'react'
import { MapPin, Plus, Search, Clock, Mail } from 'lucide-react'
import { BUILDING_BY_ID } from '../data'
import ReportItemModal from './ReportItemModal'

const STATUS_FILTERS = ['All', 'Lost', 'Found']

export default function LostFoundView({ items, onReportItem, onOpenBuilding, studentSession }) {
  const defaultReporter = studentSession
    ? `${studentSession.fullName} (${studentSession.regId})`
    : ''

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false
      if (!q) return true
      const buildingName = (BUILDING_BY_ID[item.buildingId]?.name || '').toLowerCase()
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.locationSpotted.toLowerCase().includes(q) ||
        buildingName.includes(q)
      )
    })
  }, [items, query, statusFilter])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[#0F172A] tracking-tight">Lost &amp; Found Hub</h2>
          <p className="text-sm text-[#64748B] mt-0.5">
            Search reported items across campus buildings or log a new find.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium shadow-sm hover:opacity-95 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          <span>Report Item</span>
        </button>
      </div>

      {/* Search & Status Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by item, description, or building..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0D9488]"
          />
        </div>

        <div className="inline-flex items-center gap-1 bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-lg p-1 self-start sm:self-auto">
          {STATUS_FILTERS.map((status) => {
            const active = statusFilter === status
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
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
                {status}
              </button>
            )
          })}
        </div>
      </div>

      {/* Item Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-[#0F172A]">No matching items found</p>
          <p className="text-xs text-[#64748B] mt-1">Try clearing your search query or switching filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredItems.map((item) => {
            const buildingName = BUILDING_BY_ID[item.buildingId]?.name || item.buildingId
            const isFound = item.status === 'Found'

            return (
              <article
                key={item.id}
                className="bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        isFound
                          ? 'bg-[#F0FDFA] text-[#0D9488] border-[#99F6E4]'
                          : 'bg-[#F1F5F9] text-[#0F172A] border-[#CBD5E1]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isFound ? 'bg-[#0D9488]' : 'bg-[#0F172A]'
                        }`}
                      />
                      {item.status}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                      <Clock className="w-3 h-3" />
                      {item.reportedAt}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-[#0F172A] mt-3">{item.title}</h3>
                  <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">{item.description}</p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#E2E8F0]/80 space-y-2 text-xs">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenBuilding(item.buildingId)}
                        className="font-medium text-[#0D9488] hover:underline"
                      >
                        {buildingName}
                      </button>
                      <span className="text-[#475569]"> · {item.locationSpotted}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#64748B]">
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.contact}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {isModalOpen && (
        <ReportItemModal
          defaultReporter={defaultReporter}
          onClose={() => setIsModalOpen(false)}
          onSubmit={onReportItem}
        />
      )}
    </div>
  )
}
