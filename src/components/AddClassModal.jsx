import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { BUILDINGS } from '../data'
import { addMinutesToTime } from '../utils/time'

export default function AddClassModal({ onClose, onSave }) {
  const defaultStart = useMemo(() => {
    const future = new Date(Date.now() + 30 * 60 * 1000)
    return `${String(future.getHours()).padStart(2, '0')}:${String(future.getMinutes()).padStart(2, '0')}`
  }, [])

  const [form, setForm] = useState({
    code: '',
    title: '',
    instructor: '',
    buildingId: 'main-academic-block',
    room: '',
    startTime: defaultStart,
    duration: '60',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.room.trim()) return

    onSave({
      id: `cls-${Date.now()}`,
      code: form.code.trim() || 'ELECTIVE',
      title: form.title.trim(),
      instructor: form.instructor.trim() || 'TBA',
      buildingId: form.buildingId,
      room: form.room.trim(),
      startTime: form.startTime,
      endTime: addMinutesToTime(form.startTime, Number(form.duration)),
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/25 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Add Quick Class"
    >
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E2E8F0] shadow-lg rounded-xl p-6">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
          <h3 className="text-base font-semibold text-[#0F172A]">Add Quick Class</h3>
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
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">Course Code</label>
              <input
                type="text"
                placeholder="CS 410"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-[#475569] mb-1">Class Title *</label>
              <input
                type="text"
                required
                placeholder="Distributed Systems"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">Campus Building</label>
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
              <label className="block text-xs font-medium text-[#475569] mb-1">Room Number *</label>
              <input
                type="text"
                required
                placeholder="MAB-305"
                value={form.room}
                onChange={(e) => setForm({ ...form, room: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">Start Time *</label>
              <input
                type="time"
                required
                value={form.startTime}
                onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">Duration</label>
              <select
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
              >
                <option value="45">45 minutes</option>
                <option value="60">60 minutes</option>
                <option value="75">75 minutes</option>
                <option value="90">90 minutes</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1">Instructor</label>
            <input
              type="text"
              placeholder="Prof. Priya Sharma"
              value={form.instructor}
              onChange={(e) => setForm({ ...form, instructor: e.target.value })}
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
              Save Class
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
