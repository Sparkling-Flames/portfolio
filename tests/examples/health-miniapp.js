/* Dates arrive as local YYYY-MM-DD strings. UTC is used only for stepping
   between calendar labels, so daylight saving does not skip a day. */
function weeklyReport(end, meals, workouts, weights) {
  const anchor = new Date(end + 'T00:00:00Z');
  const rows = new Map();
  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date(anchor);
    date.setUTCDate(date.getUTCDate() - offset);
    const day = date.toISOString().slice(0,10);
    rows.set(day, {day, intake:0, exercise:0, weight:null});
  }
  for (const meal of meals) {
    const row = rows.get(meal.consumedAt.slice(0,10));
    if (row) row.intake += meal.calories;
  }
  for (const workout of workouts) {
    const row = rows.get(workout.date);
    if (row) row.exercise += workout.calories;
  }
  const latest = new Map();
  for (const log of weights) {
    const row = rows.get(log.date);
    const time = log.updatedAt ?? log.createdAt;
    if (row && time >= (latest.get(log.date) ?? -Infinity)) {
      row.weight = log.weight;
      latest.set(log.date,time);
    }
  }
  return [...rows.values()];
}
// Only the intake component of the original app's rule-based score.
function intakePoints(intake, target) {
  if (!intake) return 0;
  const ratio = intake / target;
  if (ratio >= .85 && ratio <= 1.15) return 20;
  if (ratio >= .7 && ratio <= 1.3) return 10;
  return -10;
}
// The earlier home screen had a wider full-credit band than the detail screen.
function legacyHomePoints(intake, target) {
  if (!intake) return 0;
  const ratio = intake / target;
  return ratio >= .8 && ratio <= 1.2 ? 20 : 10;
}
if (typeof module !== 'undefined') module.exports = {weeklyReport, intakePoints, legacyHomePoints};
