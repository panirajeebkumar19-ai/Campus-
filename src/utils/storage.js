export const STORAGE_KEYS = {
  session: 'campus_buddy_session_v2',
  classes: 'campus_buddy_classes_v2',
  events: 'campus_buddy_events_v2',
  lostFound: 'campus_buddy_lost_found_v2',
  canteenCrowd: 'campus_buddy_canteen_crowd_v1',
  dailyLimit: 'campus_buddy_daily_limit_v1',
  personalSpend: 'campus_buddy_personal_spend_v1',
  hostelSplits: 'campus_buddy_hostel_splits_v1',
}

export function loadStored(key, fallbackFactory) {
  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {
    // Ignore storage read errors and fall back to seed data
  }
  return typeof fallbackFactory === 'function' ? fallbackFactory() : fallbackFactory
}

export function loadNumber(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) {
      const num = Number(raw)
      if (Number.isFinite(num) && num >= 0) return num
    }
  } catch {
    // Ignore storage read errors
  }
  return fallback
}

export function loadString(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return raw
  } catch {
    // Ignore storage read errors
  }
  return fallback
}

export function saveStored(key, value) {
  try {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value))
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSession() {
  try {
    localStorage.removeItem('campus_buddy_session_v1')
    const raw = localStorage.getItem(STORAGE_KEYS.session)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed.fullName === 'string' && typeof parsed.regId === 'string') {
      return parsed
    }
  } catch {
    // Ignore storage read errors
  }
  return null
}

export function saveSession(session) {
  try {
    if (session) {
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session))
    } else {
      localStorage.removeItem(STORAGE_KEYS.session)
    }
  } catch {
    // Ignore storage quota errors
  }
}
