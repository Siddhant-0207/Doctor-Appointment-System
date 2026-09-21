/**
 * CarePoint — Slot conflict utilities (DSA talking point)
 *
 * Appointments are stored as discrete time intervals of fixed length
 * (default 30 minutes). We treat each booked slot as a half-open interval
 * [start, end) on a timeline and reject any new booking that overlaps an
 * existing one for the same doctor and calendar day.
 *
 * Why half-open intervals?
 *   A 10:00–10:30 booking and a 10:30–11:00 booking do NOT conflict.
 *   Using [start, end) makes the adjacency check O(1) per candidate.
 *
 * Complexity for hasSlotConflict:
 *   Let n = number of already-booked times on that day.
 *   Parsing + overlap scan ⇒ O(n) time, O(1) extra space.
 */

const SLOT_DURATION_MINUTES = 30;

/**
 * Parse display times like "10:00 AM" / "10:30 AM" into minutes since midnight.
 * Returns null if the string cannot be parsed.
 */
const parseTimeToMinutes = (timeStr) => {
  if (!timeStr || typeof timeStr !== 'string') return null;

  const cleaned = timeStr.trim().toUpperCase();
  // Match "H:MM AM/PM" or "HH:MM AM/PM"
  const match = cleaned.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
  if (!match) return null;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3];

  if (hours < 1 || hours > 12 || minutes < 0 || minutes > 59) return null;

  if (period === 'AM') {
    if (hours === 12) hours = 0;
  } else if (hours !== 12) {
    hours += 12;
  }

  return hours * 60 + minutes;
};

/**
 * Build a [start, end) interval in minutes for a slot start time.
 */
const toInterval = (timeStr, durationMinutes = SLOT_DURATION_MINUTES) => {
  const start = parseTimeToMinutes(timeStr);
  if (start === null) return null;
  return { start, end: start + durationMinutes };
};

/**
 * Two half-open intervals [aStart, aEnd) and [bStart, bEnd) overlap
 * iff aStart < bEnd AND bStart < aEnd.
 */
const intervalsOverlap = (a, b) => a.start < b.end && b.start < a.end;

/**
 * Conflict-free check for CarePoint booking.
 *
 * @param {string} slotDate      - Date key, e.g. "21_9_2026"
 * @param {string} slotTime      - Proposed start time, e.g. "10:00 AM"
 * @param {Object} slotsBooked   - Doctor's slots_booked map { dateKey: [times...] }
 * @param {number} [durationMinutes]
 * @returns {{ conflict: boolean, reason?: string }}
 */
const hasSlotConflict = (slotDate, slotTime, slotsBooked = {}, durationMinutes = SLOT_DURATION_MINUTES) => {
  const proposed = toInterval(slotTime, durationMinutes);
  if (!proposed) {
    return { conflict: true, reason: 'Invalid slot time format' };
  }

  const bookedTimes = Array.isArray(slotsBooked[slotDate]) ? slotsBooked[slotDate] : [];

  for (let i = 0; i < bookedTimes.length; i++) {
    const existing = toInterval(bookedTimes[i], durationMinutes);
    if (!existing) continue;

    if (intervalsOverlap(proposed, existing)) {
      return {
        conflict: true,
        reason: `Slot overlaps existing booking at ${bookedTimes[i]}`
      };
    }
  }

  // Exact duplicate (same start) is also a conflict (covers identical strings)
  if (bookedTimes.includes(slotTime)) {
    return { conflict: true, reason: 'This slot is already booked' };
  }

  return { conflict: false };
};

/**
 * Immutably add a booked time to slots_booked (used after a successful book).
 * Returns a new object — never mutates the input.
 */
const addBookedSlot = (slotsBooked = {}, slotDate, slotTime) => {
  const next = { ...slotsBooked };
  const daySlots = Array.isArray(next[slotDate]) ? [...next[slotDate]] : [];
  if (!daySlots.includes(slotTime)) {
    daySlots.push(slotTime);
  }
  next[slotDate] = daySlots;
  return next;
};

/**
 * Remove a booked time (used on cancel / reschedule).
 */
const removeBookedSlot = (slotsBooked = {}, slotDate, slotTime) => {
  const next = { ...slotsBooked };
  if (!Array.isArray(next[slotDate])) return next;

  next[slotDate] = next[slotDate].filter((t) => t !== slotTime);
  if (next[slotDate].length === 0) {
    delete next[slotDate];
  }
  return next;
};

module.exports = {
  SLOT_DURATION_MINUTES,
  parseTimeToMinutes,
  toInterval,
  intervalsOverlap,
  hasSlotConflict,
  addBookedSlot,
  removeBookedSlot
};
