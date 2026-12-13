"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { getWeeklyReport, weightChange, calculateMaxY } = require("./weekly-report");
const { createWeightChart } = require("./weight-chart");

const now = new Date("2025-12-31T16:00:00Z");
const today = "2026-01-01";

test("seven Beijing dates across New Year with explicit dates and legacy timestamps", () => {
  const { data } = getWeeklyReport({
    meals: [
      { date: "2025-12-25", calories: 200 },
      { date: today, calories: "1600" },
      { consumedAt: now.getTime(), calories: 500 },
      { consumedAt: now.toISOString(), calories: 200 },
      { date: "2025-12-31", consumedAt: now.toISOString(), calories: 300 },
    ],
    workouts: [{ date: today, calories: 150 }, { date: today, calories: 220 }],
  }, now);
  assert.equal(data.length, 7);
  assert.deepEqual(data[0], { date: "12-26", intake: 0, burned: 0, weight: null });
  assert.equal(data[5].intake, 300);
  assert.deepEqual(data[6], { date: "01-01", intake: 2300, burned: 370, weight: null });
  assert.equal(calculateMaxY(data), 2500);
});

test("the latest measurement wins and the profile only fills a missing current day", () => {
  const input = { userProfile: { weight: 62.1 }, weighIns: [
    { date: "2025-12-28", weight: 62.4, updatedAt: 30 },
    { date: "2025-12-28", weight: 62.5, createdAt: 20 },
  ] };
  const { data } = getWeeklyReport(input, now);
  assert.deepEqual(data.map(row => row.weight), [null, null, 62.4, null, null, null, 62.1]);
  assert.equal(weightChange(data), -0.3);
  input.weighIns.push({ date: today, weight: 62.2 });
  assert.equal(getWeeklyReport(input, now).data[6].weight, 62.2);
  assert.equal(weightChange(data.slice(0, 6)), null);
});

test("Canvas keeps the original date positions when measurements are missing", () => {
  const { data } = getWeeklyReport({ weighIns: [
    { date: "2025-12-28", weight: 62 },
    { date: today, weight: 63 },
  ] }, now);
  const chart = createWeightChart(data, 360, 200);
  const calls = [];
  const ctx = new Proxy({}, { get: (_, key) => (...args) => calls.push([key, ...args]) });
  chart.drawWeightChart(ctx);
  const points = calls.filter(([name]) => name === "arc");
  assert.deepEqual(points.map(([, x]) => x), [130, 330]);
  assert.ok(points[0][2] > points[1][2]);
  assert.deepEqual(calls.filter(([name]) => name === "fillText").slice(-7)
    .map(([, label]) => label), data.map(row => row.date));
  assert.deepEqual(calls.at(-1), ["draw"]);
});
