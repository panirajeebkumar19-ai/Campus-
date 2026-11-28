import { useState } from 'react'
import { X } from 'lucide-react'
import { BUILDINGS } from '../data'

export default function ReportItemModal({ defaultReporter, onClose, onSubmit }) {
  const [form, setForm] = useState({
    status: 'Lost',
    title: '',
    buildingId: 'library',
    locationSpotted: '',
    description: '',
    contact: defaultReporter,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.locationSpotted.trim() || !form.contact.trim()) return

    onSubmit({
      id: `lf-${Date.now()}`,
      status: form.status,
      title: form.title.trim(),
      buildingId: form.buildingId,
      locationSpotted: form.locationSpotted.trim(),
      reportedAt: 'Just now',
      description: form.description.trim() || 'No additional notes provided.',
      contact: form.contact.trim(),
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/25 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Report Lost or Found Item"
    >
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E2E8F0] shadow-lg rounded-xl p-6">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
          <h3 className="text-base font-semibold text-[#0F172A]">Report Lost or Found Item</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1.5">Report Type</label>
            <div className="grid grid-cols-2 gap-2">
              {['Lost', 'Found'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setForm({ ...form, status })}
                  className={`py-2 rounded-lg text-sm font-medium border transition-colors ${
                    form.status === status
                      ? 'bg-[#F0FDFA] text-[#0D9488] border-[#0D9488]'
                      : 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1">Item Name *</label>
            <input
              type="text"
              required
              placeholder="Silver Mechanical Pencil Case"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">Campus Spot</label>
              <select
                value={form.buildingId}
                onChange={(e) => setForm({ ...form, buildingId: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
              >
                {BUILDINGS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">Exact Spot *</label>
              <input
                type="text"
                required
                placeholder="2nd Floor Desk 12"
                value={form.locationSpotted}
                onChange={(e) => setForm({ ...form, locationSpotted: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1">Description</label>
            <textarea
              rows={2}
              placeholder="Color, distinguishing marks, or where it was turned in..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1">
              Reported By / Contact *
            </label>
            <input
              type="text"
              required
              placeholder="Name & Registration ID or email"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#E2E8F0] text-sm font-medium text-[#475569] hover:bg-[#F8FAFC]"
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{ background: 'linear-gradient(135deg, #0F766E, #0D9488)' }}
              className="px-4 py-2 rounded-lg text-white text-sm font-medium shadow-sm hover:opacity-95"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
