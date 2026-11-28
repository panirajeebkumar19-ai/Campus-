import { useEffect, useMemo, useState } from 'react'
import { Check, Pencil, Plus, Receipt, Wallet } from 'lucide-react'
import { BUILDINGS, BUILDING_BY_ID } from '../data'

const HOSTEL_BUILDINGS = BUILDINGS.filter((b) => b.id.startsWith('bh-'))

export default function HostelBudgetView({
  dailyLimit,
  personalSpend,
  splits,
  defaultHostelId,
  onUpdateDailyLimit,
  onAddPersonalSpend,
  onAddSplit,
  onToggleSplitSettled,
}) {
  const [isEditingLimit, setIsEditingLimit] = useState(false)
  const [limitDraft, setLimitDraft] = useState(String(dailyLimit))
  const [quickSpendDraft, setQuickSpendDraft] = useState('')

  const [splitForm, setSplitForm] = useState({
    title: '',
    hostelId: defaultHostelId && defaultHostelId.startsWith('bh-') ? defaultHostelId : 'bh-2',
    totalAmount: '',
    splitAmong: '4',
  })

  useEffect(() => {
    setLimitDraft(String(dailyLimit))
  }, [dailyLimit])

  useEffect(() => {
    if (defaultHostelId && defaultHostelId.startsWith('bh-')) {
      setSplitForm((prev) => ({ ...prev, hostelId: defaultHostelId }))
    }
  }, [defaultHostelId])

  const todaySplitsShare = useMemo(() => {
    return splits.reduce((sum, s) => {
      if (!s.settled && String(s.createdAt).startsWith('Today')) {
        return sum + Math.round(s.totalAmount / Math.max(1, s.splitAmong))
      }
      return sum
    }, 0)
  }, [splits])

  const totalTodaySpend = personalSpend + todaySplitsShare
  const progressPct = dailyLimit > 0 ? Math.min(100, Math.round((totalTodaySpend / dailyLimit) * 100)) : 100
  const remaining = dailyLimit - totalTodaySpend

  const previewTotal = Number(splitForm.totalAmount) || 0
  const previewCount = Math.max(1, Number(splitForm.splitAmong) || 1)
  const previewEach = previewTotal > 0 ? Math.round(previewTotal / previewCount) : 0

  const handleSaveLimit = (e) => {
    e.preventDefault()
    const parsed = Number(limitDraft)
    if (Number.isFinite(parsed) && parsed > 0) {
      onUpdateDailyLimit(Math.round(parsed))
      setIsEditingLimit(false)
    }
  }

  const handleAddQuickSpend = (e) => {
    e.preventDefault()
    const parsed = Number(quickSpendDraft)
    if (Number.isFinite(parsed) && parsed > 0) {
      onAddPersonalSpend(Math.round(parsed))
      setQuickSpendDraft('')
    }
  }

  const handleAddSplit = (e) => {
    e.preventDefault()
    const total = Number(splitForm.totalAmount)
    const count = Math.max(2, Number(splitForm.splitAmong) || 2)
    if (!splitForm.title.trim() || !Number.isFinite(total) || total <= 0) return

    onAddSplit({
      id: `spl-${Date.now()}`,
      title: splitForm.title.trim(),
      hostelId: splitForm.hostelId,
      totalAmount: Math.round(total),
      splitAmong: count,
      createdAt: 'Today · Just now',
      settled: false,
    })

    setSplitForm((prev) => ({
      ...prev,
      title: '',
      totalAmount: '',
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-semibold text-[#0F172A] tracking-tight">Hostel Budget</h2>
          <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#F0FDFA] text-[#0D9488] border border-[#CCFBF1]">
            #Budget_Mate
          </span>
        </div>
        <p className="text-sm text-[#64748B] mt-0.5">
          Track today&apos;s pocket-money limit and split shared BH 1–BH 5 hostel expenses.
        </p>
      </div>

      {/* Daily Pocket-Money Tracker */}
      <div
        style={{ background: 'linear-gradient(135deg, #FFFFFF, #F0FDFA)' }}
        className="rounded-xl border border-[#99F6E4] shadow-sm p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-lg text-white flex items-center justify-center shadow-sm"
              style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
            >
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#0F172A]">Daily Pocket-Money Tracker</h3>
              <p className="text-xs text-[#475569] tabular-nums">
                Personal spend ₹{personalSpend} + unsettled today&apos;s split share ₹{todaySplitsShare}
              </p>
            </div>
          </div>

          {isEditingLimit ? (
            <form onSubmit={handleSaveLimit} className="flex items-center gap-2">
              <label htmlFor="daily-limit-input" className="text-xs text-[#475569]">
                Limit (₹)
              </label>
              <input
                id="daily-limit-input"
                type="number"
                min="50"
                step="10"
                value={limitDraft}
                onChange={(e) => setLimitDraft(e.target.value)}
                className="w-24 px-2.5 py-1.5 text-xs bg-[#FFFFFF] border border-[#0D9488] rounded-lg text-[#0F172A] tabular-nums focus:outline-none"
              />
              <button
                type="submit"
                style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-white shadow-sm"
              >
                Save
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditingLimit(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] text-xs font-medium text-[#475569] hover:border-[#0D9488] hover:text-[#0D9488] shadow-sm self-start sm:self-auto"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit Daily Limit (₹{dailyLimit})</span>
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex items-baseline justify-between text-xs mb-2">
            <span className="font-semibold text-[#0F172A] tabular-nums">
              ₹{totalTodaySpend} spent{' '}
              <span className="font-normal text-[#64748B]">of ₹{dailyLimit} daily limit</span>
            </span>
            <span
              className={`font-medium tabular-nums ${
                remaining >= 0 ? 'text-[#0D9488]' : 'text-[#DC2626]'
              }`}
            >
              {remaining >= 0 ? `₹${remaining} remaining` : `₹${Math.abs(remaining)} over limit`}
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-[#E2E8F0] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPct}%`,
                background:
                  remaining >= 0
                    ? 'linear-gradient(135deg, #0F766E, #0D9488)'
                    : '#DC2626',
              }}
            />
          </div>
        </div>

        {/* Quick Personal Spend Log */}
        <form onSubmit={handleAddQuickSpend} className="pt-1 flex flex-wrap items-center gap-2">
          <input
            type="number"
            min="1"
            placeholder="Log quick spend (₹)"
            value={quickSpendDraft}
            onChange={(e) => setQuickSpendDraft(e.target.value)}
            className="w-44 px-3 py-1.5 text-xs bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0D9488]"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#CBD5E1] text-xs font-medium text-[#0F172A] hover:border-[#0D9488] hover:text-[#0D9488]"
          >
            + Add Spend
          </button>
        </form>
      </div>

      {/* Splitter Form + Recent Splits List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Quick Hostel Expense Splitter Form */}
        <form
          onSubmit={handleAddSplit}
          className="lg:col-span-5 bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 space-y-4"
        >
          <div className="flex items-center gap-2 pb-3 border-b border-[#E2E8F0]/80">
            <Receipt className="w-4 h-4 text-[#0D9488]" />
            <h3 className="text-sm font-semibold text-[#0F172A]">Quick Hostel Expense Splitter</h3>
          </div>

          <div>
            <label htmlFor="split-title" className="block text-xs font-medium text-[#475569] mb-1">
              Expense Title *
            </label>
            <input
              id="split-title"
              type="text"
              required
              placeholder="e.g., BH 2 Dinner"
              value={splitForm.title}
              onChange={(e) => setSplitForm({ ...splitForm, title: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          <div>
            <label htmlFor="split-hostel" className="block text-xs font-medium text-[#475569] mb-1">
              Hostel Block
            </label>
            <select
              id="split-hostel"
              value={splitForm.hostelId}
              onChange={(e) => setSplitForm({ ...splitForm, hostelId: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
            >
              {HOSTEL_BUILDINGS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="split-amount" className="block text-xs font-medium text-[#475569] mb-1">
                Total Amount (₹) *
              </label>
              <input
                id="split-amount"
                type="number"
                required
                min="1"
                placeholder="600"
                value={splitForm.totalAmount}
                onChange={(e) => setSplitForm({ ...splitForm, totalAmount: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] tabular-nums focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label htmlFor="split-roommates" className="block text-xs font-medium text-[#475569] mb-1">
                Roommates
              </label>
              <input
                id="split-roommates"
                type="number"
                required
                min="2"
                max="12"
                value={splitForm.splitAmong}
                onChange={(e) => setSplitForm({ ...splitForm, splitAmong: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] tabular-nums focus:outline-none focus:border-[#0D9488]"
              />
            </div>
          </div>

          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5 text-xs text-[#475569] tabular-nums">
            {previewTotal > 0 ? (
              <span>
                ₹{previewTotal} split among {previewCount} roommates ={' '}
                <strong className="text-[#0D9488] font-semibold">₹{previewEach} each</strong>
              </span>
            ) : (
              <span>Enter an amount to preview each roommate&apos;s share.</span>
            )}
          </div>

          <button
            type="submit"
            style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-medium shadow-sm hover:opacity-95 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            <span>Add Expense Split</span>
          </button>
        </form>

        {/* Recent Splits List */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]/80">
            <h3 className="text-sm font-semibold text-[#0F172A]">Recent Hostel Splits</h3>
            <span className="text-xs text-[#64748B]">
              {splits.filter((s) => !s.settled).length} pending
            </span>
          </div>

          {splits.length === 0 ? (
            <p className="text-xs text-[#64748B] py-6 text-center">No hostel expense splits logged yet.</p>
          ) : (
            <div className="space-y-3">
              {splits.map((split) => {
                const perPerson = Math.round(split.totalAmount / Math.max(1, split.splitAmong))
                const hostelName = BUILDING_BY_ID[split.hostelId]?.name || split.hostelId

                return (
                  <div
                    key={split.id}
                    className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      split.settled
                        ? 'bg-[#F8FAFC] border-[#E2E8F0]/80 opacity-80'
                        : 'bg-[#FFFFFF] border-[#E2E8F0] shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#F0FDFA] text-[#0D9488] border border-[#CCFBF1]">
                          {hostelName}
                        </span>
                        <span className="text-xs text-[#64748B]">{split.createdAt}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-[#0F172A] mt-1.5">{split.title}</h4>
                      <p className="text-xs text-[#475569] mt-0.5 tabular-nums">
                        ₹{split.totalAmount} split among {split.splitAmong} roommates ={' '}
                        <span className="font-semibold text-[#0F172A]">₹{perPerson} each</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSplitSettled(split.id)}
                      style={
                        split.settled
                          ? { background: 'linear-gradient(135deg, #0F766E, #0D9488)' }
                          : undefined
                      }
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors shrink-0 ${
                        split.settled
                          ? 'text-white border-[#0D9488] shadow-sm'
                          : 'bg-[#FFFFFF] text-[#0F172A] border-[#CBD5E1] hover:border-[#0D9488] hover:text-[#0D9488]'
                      }`}
                    >
                      {split.settled ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Settled</span>
                        </>
                      ) : (
                        <span>Mark Settled</span>
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
