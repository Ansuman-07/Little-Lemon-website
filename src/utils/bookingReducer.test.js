import { initializeTimes, updateTimes } from '../pages/BookingPage';

describe('Booking Reducer Functions', () => {
  test('initializeTimes returns a non-empty array of time strings', () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
    times.forEach((slot) => {
      expect(typeof slot).toBe('string');
      expect(slot).toMatch(/^\d{2}:\d{2}$/);
    });
  });

  test('updateTimes returns updated time slots when dispatched with UPDATE_TIMES', () => {
    const initialState = ['17:00', '18:00'];
    const newState = updateTimes(initialState, {
      type: 'UPDATE_TIMES',
      payload: '2026-12-25',
    });

    expect(Array.isArray(newState)).toBe(true);
    expect(newState.length).toBeGreaterThan(0);
  });

  test('updateTimes returns existing state for unknown action types', () => {
    const initialState = ['17:00', '18:00'];
    const result = updateTimes(initialState, { type: 'UNKNOWN_ACTION' });
    expect(result).toEqual(initialState);
  });
});
