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
if (typeof module !== 'undefined') module.exports = conflict;
