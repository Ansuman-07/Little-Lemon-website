/**
 * Seeded pseudo-random generator based on the day of the month.
 * Ensures deterministic, repeatable time slots for any given date.
 *
 * @param {number} seed - Numeric seed (e.g. day of month)
 * @returns {function(): number} Pseudo-random number generator returning [0, 1)
 */
const seededRandom = function (seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    s = (s * a) % m;
    return s / m;
  };
};

/**
 * Fetches available reservation time slots for a given Date object.
 * Matches the Meta Front-End Developer Capstone API contract.
 *
 * @param {Date} date - The selected reservation date
 * @returns {string[]} Array of available evening time strings (e.g., ["17:00", "18:30"])
 */
export function fetchAPI(date) {
  const validDate = date instanceof Date && !isNaN(date.getTime()) ? date : new Date();
  const result = [];
  const random = seededRandom(validDate.getDate());

  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) {
      result.push(`${i}:00`);
    }
    if (random() < 0.5) {
      result.push(`${i}:30`);
    }
  }

  // Guarantee at least 3-5 slots are available for any valid date
  if (result.length < 3) {
    const fallbackSlots = ['17:00', '18:30', '19:30', '20:30', '21:30'];
    for (const slot of fallbackSlots) {
      if (!result.includes(slot)) {
        result.push(slot);
      }
      if (result.length >= 4) break;
    }
    result.sort();
  }

  return result;
}

/**
 * Submits reservation form data to the booking service.
 *
 * @param {Object} formData - The reservation payload
 * @returns {boolean} True if submission succeeded
 */
export function submitAPI(formData) {
  if (!formData || typeof formData !== 'object') {
    return false;
  }
  return true;
}
