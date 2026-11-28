import { useMemo, useState } from 'react'
import { Clock, Search, UtensilsCrossed, Users } from 'lucide-react'
import { CANTEEN_CROWD_LEVELS, CANTEEN_MENU } from '../data'

const CATEGORIES = ['All', 'Breakfast', 'Meals', 'Snacks', 'Beverages']
const CROWD_KEYS = ['low', 'moderate', 'peak']

export default function CanteenView({ crowdLevel, onChangeCrowdLevel }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [vegOnly, setVegOnly] = useState(false)
  const [query, setQuery] = useState('')

  const activeCrowd = CANTEEN_CROWD_LEVELS[crowdLevel] || CANTEEN_CROWD_LEVELS.moderate

  const filteredMenu = useMemo(() => {
    const q = query.trim().toLowerCase()
    return CANTEEN_MENU.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false
      if (vegOnly && !item.veg) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      )
    })
  }, [selectedCategory, vegOnly, query])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold text-[#0F172A] tracking-tight">Canteen &amp; Eats</h2>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#F0FDFA] text-[#0D9488] border border-[#CCFBF1]">
              #Local_Eats
            </span>
          </div>
          <p className="text-sm text-[#64748B] mt-0.5">
            Live Campus Canteen crowd status and categorized daily menu.
          </p>
        </div>
      </div>

      {/* Live Crowd & Wait-Time Banner */}
      <div
        style={{ background: 'linear-gradient(135deg, #FFFFFF, #F0FDFA)' }}
        className="rounded-xl border border-[#99F6E4] shadow-sm p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#FFFFFF] text-[#0D9488] border border-[#99F6E4]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              Live Canteen Telemetry
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#475569]">
              <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
              {activeCrowd.waitText}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-semibold text-[#0F172A]">
            Cafeteria Status: {activeCrowd.label} · {activeCrowd.waitText}
          </h3>
          <p className="text-xs sm:text-sm text-[#475569]">{activeCrowd.note}</p>
        </div>

        {/* Crowd Simulator Toggle */}
        <div className="flex flex-col items-start lg:items-end gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B]">
            <Users className="w-3.5 h-3.5" />
            Simulate Crowd Level
          </span>
          <div className="inline-flex items-center gap-1 bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg p-1 shadow-sm">
            {CROWD_KEYS.map((key) => {
              const active = crowdLevel === key
              const label = key === 'low' ? 'Low' : key === 'moderate' ? 'Moderate' : 'Peak'
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onChangeCrowdLevel(key)}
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
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dosa, thali, coffee..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          <button
            type="button"
            onClick={() => setVegOnly((v) => !v)}
            className={`inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border shadow-sm transition-colors ${
              vegOnly
                ? 'bg-[#F0FDFA] text-[#0D9488] border-[#0D9488]'
                : 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0]/80 hover:text-[#0F172A]'
            }`}
          >
            <span className="w-3.5 h-3.5 rounded-[3px] border border-[#059669] flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
            </span>
            <span>Veg Only</span>
          </button>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-lg p-1 self-start lg:self-auto">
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
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {/* Menu Grid */}
      {filteredMenu.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-10 text-center">
          <UtensilsCrossed className="w-6 h-6 text-[#94A3B8] mx-auto" />
          <p className="text-sm font-medium text-[#0F172A] mt-2">No menu items match your filters</p>
          <p className="text-xs text-[#64748B] mt-1">Try switching categories or clearing the search box.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredMenu.map((item) => (
            <article
              key={item.id}
              className="bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {/* Veg / Non-Veg Dot Indicator */}
                    <span
                      title={item.veg ? 'Vegetarian' : 'Non-Vegetarian'}
                      className={`w-4 h-4 rounded-[3px] border flex items-center justify-center shrink-0 ${
                        item.veg ? 'border-[#059669]' : 'border-[#DC2626]'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.veg ? 'bg-[#059669]' : 'bg-[#DC2626]'
                        }`}
                      />
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">{item.category}</span>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">
                    <Clock className="w-3 h-3 text-[#0D9488]" />
                    {item.prepTime}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-[#0F172A] mt-3">{item.name}</h3>
                <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">{item.description}</p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-[#E2E8F0]/80 flex items-center justify-between">
                <span className="text-xs text-[#64748B]">
                  {item.veg ? 'Vegetarian' : 'Non-Veg'}
                </span>
                <span className="text-base font-semibold text-[#0F172A] tabular-nums">
                  ₹{item.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
