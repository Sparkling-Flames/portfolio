"use strict";

// Extracted from getWeeklyReport. Supply rows already scoped to one user.
function getWeeklyReport({ meals = [], workouts = [], weighIns = [], userProfile }, now = new Date()) {
  // Use UTC accessors after shifting to UTC+8 so the host timezone is immaterial.
  const dayMs = 86_400_000;
  const dateInBeijing = ms => new Date(ms + 8 * 3_600_000).toISOString().slice(0, 10);
  const days = Array.from({ length: 7 }, (_, i) =>
    dateInBeijing(now.getTime() - (6 - i) * dayMs)
  );

  // Aggregate
  const report = days.map((date) => {
    const dayDiet = meals
      .filter((item) => {
        // Prefer explicit `date` field, fallback to consumedAt parsing for older records
        if (item.date) return item.date === date;
        const stamp = item.consumedAt;
        if (typeof stamp === "number") return dateInBeijing(stamp) === date;
        if (!stamp) return false;
        if (!/(Z|[+-]\d\d:?\d\d)$/i.test(stamp)) return stamp.startsWith(date);
        const ms = Date.parse(stamp);
        return Number.isFinite(ms) && dateInBeijing(ms) === date;
      })
      .reduce((sum, item) => sum + (Number(item.calories) || 0), 0);

    const daySport = workouts
      .filter((item) => item.date === date)
      .reduce((sum, item) => sum + (Number(item.calories) || 0), 0);

    // Keep the latest measurement on each date.
    const dayWeightLog = weighIns
      .filter((item) => item.date === date)
      .sort(
        (a, b) =>
          (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0)
      )[0];
    let dayWeight = dayWeightLog ? dayWeightLog.weight : null;
    // Only use the current profile weight as a fallback for today.
    if (!dayWeight && userProfile?.weight && date === days[6]) {
      dayWeight = userProfile.weight;
    }

    return {
      date: date.slice(5), // MM-DD
      intake: dayDiet,
      burned: daySport,
      weight: dayWeight,
    };
  });

  return {
    code: 0,
    data: report,
  };
}

function calculateMaxY(chartData = []) {
  let max = 0;
  chartData.forEach((d) => {
    if (d.intake > max) max = d.intake;
    if (d.burned > max) max = d.burned;
  });
  return Math.max(2000, Math.ceil(max / 500) * 500);
}

function weightChange(chartData) {
  const weights = chartData.filter((d) => d.weight).map((d) => d.weight);
  if (weights.length >= 2) {
    const first = weights[0];
    const last = weights[weights.length - 1];
    return Number((last - first).toFixed(1));
  }
  return null;
}

module.exports = { getWeeklyReport, calculateMaxY, weightChange };
