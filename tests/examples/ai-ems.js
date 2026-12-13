/* A session is already expanded to a date, a room and a cohort.
   Times are integer minutes from midnight in the campus time zone. */
function conflict(candidate, sessions) {
  for (const item of sessions) {
    if (item.cancelled || item.day !== candidate.day) continue;
    if (candidate.offering && item.offering === candidate.offering) continue;
    // Half-open intervals allow two classes to meet at a boundary.
    const start = Math.max(item.start, candidate.start);
    const end = Math.min(item.end, candidate.end);
    if (start >= end) continue;
    const sameRoom = item.room && item.room === candidate.room;
    const sameCohort = item.major === candidate.major && item.year === candidate.year;
    if (sameRoom || sameCohort) {
      return {reason: sameRoom ? 'room' : 'cohort', minutes:end-start};
    }
  }
  return null;
}
function saveAttendance(current, incoming) {
  return current === 'on_leave' ? current : incoming;
}

// One student, one course. Earlier sessions are complete and not cancelled.
function attendanceExample(previous, original, stage) {
  let current = original;
  if (stage !== 'pending') current = 'on_leave';
  if (stage === 'resaved') current = saveAttendance(current, 'absent');
  if (stage === 'cancelled') current = original;
  const records = [...previous, current];
  const counted = records.filter(status => status !== 'on_leave');
  const attended = counted.filter(status => ['present','late','excused'].includes(status)).length;
  const absent = counted.filter(status => status === 'absent').length;
  return {current, attended, counted:counted.length, absent, flagged:absent >= 3,
    rate:counted.length ? Math.round(100 * attended / counted.length) : 0};
}
if (typeof module !== 'undefined') module.exports = {conflict, attendanceExample, saveAttendance};
