import { Suspense, lazy, useEffect, useMemo, useState } from 'react'
import {
  createInitialClasses,
  INITIAL_EVENTS,
  INITIAL_HOSTEL_SPLITS,
  INITIAL_LOST_FOUND,
} from './data'
import {
  STORAGE_KEYS,
  loadNumber,
  loadSession,
  loadStored,
  loadString,
  saveSession,
  saveStored,
} from './utils/storage'
import { timeToMinutes } from './utils/time'
import UniversityHeader from './components/UniversityHeader'
import UniversityFooter from './components/UniversityFooter'
import HeroLanding from './components/HeroLanding'
import LoginModal from './components/LoginModal'
import ScheduleView from './components/ScheduleView'
import EventsView from './components/EventsView'
import LostFoundView from './components/LostFoundView'
import CanteenView from './components/CanteenView'
import HostelBudgetView from './components/HostelBudgetView'

const Campus3DView = lazy(() => import('./components/Campus3DView'))

export default function App() {
  const [studentSession, setStudentSession] = useState(() => loadSession())
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [activeView, setActiveView] = useState('home')
  const [selectedBuildingId, setSelectedBuildingId] = useState('main-academic-block')
  const [budgetHostelId, setBudgetHostelId] = useState('bh-2')

  const [classes, setClasses] = useState(() =>
    loadStored(STORAGE_KEYS.classes, () => createInitialClasses()),
  )
  const [events, setEvents] = useState(() =>
    loadStored(STORAGE_KEYS.events, INITIAL_EVENTS),
  )
  const [lostFound, setLostFound] = useState(() =>
    loadStored(STORAGE_KEYS.lostFound, INITIAL_LOST_FOUND),
  )
  const [crowdLevel, setCrowdLevel] = useState(() =>
    loadString(STORAGE_KEYS.canteenCrowd, 'moderate'),
  )
  const [dailyLimit, setDailyLimit] = useState(() =>
    loadNumber(STORAGE_KEYS.dailyLimit, 350),
  )
  const [personalSpend, setPersonalSpend] = useState(() =>
    loadNumber(STORAGE_KEYS.personalSpend, 95),
  )
  const [hostelSplits, setHostelSplits] = useState(() =>
    loadStored(STORAGE_KEYS.hostelSplits, INITIAL_HOSTEL_SPLITS),
  )

  useEffect(() => saveSession(studentSession), [studentSession])
  useEffect(() => saveStored(STORAGE_KEYS.classes, classes), [classes])
  useEffect(() => saveStored(STORAGE_KEYS.events, events), [events])
  useEffect(() => saveStored(STORAGE_KEYS.lostFound, lostFound), [lostFound])
  useEffect(() => saveStored(STORAGE_KEYS.canteenCrowd, crowdLevel), [crowdLevel])
  useEffect(() => saveStored(STORAGE_KEYS.dailyLimit, String(dailyLimit)), [dailyLimit])
  useEffect(() => saveStored(STORAGE_KEYS.personalSpend, String(personalSpend)), [personalSpend])
  useEffect(() => saveStored(STORAGE_KEYS.hostelSplits, hostelSplits), [hostelSplits])

  const nextClass = useMemo(() => {
    const now = new Date()
    const nowMinutes = now.getHours() * 60 + now.getMinutes()
    return [...classes]
      .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
      .find((cls) => timeToMinutes(cls.startTime) > nowMinutes)
  }, [classes])

  const rsvpCount = useMemo(
    () => events.filter((evt) => evt.rsvped).length,
    [events],
  )

  const pendingSplitsCount = useMemo(
    () => hostelSplits.filter((s) => !s.settled).length,
    [hostelSplits],
  )

  const handleAddClass = (newClass) => {
    setClasses((prev) => [...prev, newClass])
  }

  const handleToggleRsvp = (eventId) => {
    setEvents((prev) =>
      prev.map((evt) => {
        if (evt.id !== eventId) return evt
        const nextRsvped = !evt.rsvped
        return {
          ...evt,
          rsvped: nextRsvped,
          attendees: Math.max(0, evt.attendees + (nextRsvped ? 1 : -1)),
        }
      }),
    )
  }

  const handleReportItem = (newItem) => {
    setLostFound((prev) => [newItem, ...prev])
  }

  const handleAddSplit = (newSplit) => {
    setHostelSplits((prev) => [newSplit, ...prev])
  }

  const handleToggleSplitSettled = (splitId) => {
    setHostelSplits((prev) =>
      prev.map((s) => (s.id === splitId ? { ...s, settled: !s.settled } : s)),
    )
  }

  const handleOpenBuilding = (buildingId) => {
    setSelectedBuildingId(buildingId)
    setActiveView('campus-3d')
  }

  const handleOpenCanteen = () => {
    setActiveView('canteen')
  }

  const handleOpenBudget = (hostelId) => {
    if (hostelId && hostelId.startsWith('bh-')) {
      setBudgetHostelId(hostelId)
    }
    setActiveView('budget')
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      <UniversityHeader
        activeView={activeView}
        onSelectView={setActiveView}
        studentSession={studentSession}
        onOpenLogin={() => setIsLoginOpen(true)}
        onLogout={() => setStudentSession(null)}
        rsvpCount={rsvpCount}
        pendingSplitsCount={pendingSplitsCount}
      />

      {activeView === 'home' ? (
        <main className="flex-1">
          <HeroLanding
            studentSession={studentSession}
            nextClass={nextClass}
            eventsCount={events.length}
            lostFoundCount={lostFound.length}
            crowdLevel={crowdLevel}
            pendingSplitsCount={pendingSplitsCount}
            onSelectView={setActiveView}
            onOpenLogin={() => setIsLoginOpen(true)}
          />
        </main>
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeView === 'schedule' && (
            <ScheduleView
              classes={classes}
              onAddClass={handleAddClass}
              onOpenBuilding={handleOpenBuilding}
            />
          )}
          {activeView === 'events' && (
            <EventsView
              events={events}
              onToggleRsvp={handleToggleRsvp}
              onOpenBuilding={handleOpenBuilding}
            />
          )}
          {activeView === 'lost-found' && (
            <LostFoundView
              items={lostFound}
              onReportItem={handleReportItem}
              onOpenBuilding={handleOpenBuilding}
              studentSession={studentSession}
            />
          )}
          {activeView === 'canteen' && (
            <CanteenView
              crowdLevel={crowdLevel}
              onChangeCrowdLevel={setCrowdLevel}
            />
          )}
          {activeView === 'budget' && (
            <HostelBudgetView
              dailyLimit={dailyLimit}
              personalSpend={personalSpend}
              splits={hostelSplits}
              defaultHostelId={budgetHostelId}
              onUpdateDailyLimit={setDailyLimit}
              onAddPersonalSpend={(amount) => setPersonalSpend((prev) => prev + amount)}
              onAddSplit={handleAddSplit}
              onToggleSplitSettled={handleToggleSplitSettled}
            />
          )}
          {activeView === 'campus-3d' && (
            <Suspense
              fallback={
                <div className="bg-[#FFFFFF] border border-[#E2E8F0]/80 shadow-sm rounded-xl p-10 text-center text-sm text-[#64748B]">
                  Loading 3D Campus view...
                </div>
              }
            >
              <Campus3DView
                classes={classes}
                events={events}
                lostFound={lostFound}
                selectedBuildingId={selectedBuildingId}
                onSelectBuilding={setSelectedBuildingId}
                onOpenCanteen={handleOpenCanteen}
                onOpenBudget={handleOpenBudget}
              />
            </Suspense>
          )}
        </main>
      )}

      <UniversityFooter studentSession={studentSession} />

      {isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
          onVerified={(session) => {
            setStudentSession(session)
            setIsLoginOpen(false)
          }}
        />
      )}
    </div>
  )
}
