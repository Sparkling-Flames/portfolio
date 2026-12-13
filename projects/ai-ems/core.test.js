const test = require('node:test');
const assert = require('node:assert/strict');
const { checkSchedule } = require('./schedule');
const { normalizeApiSettings } = require('./model-options');

const monday = { weekday: 1, startTime: '09:00', endTime: '10:00', classroomId: 'R1' };
const request = {
  majorId: 'CS', gradeYear: 2025, courseStartDate: '2026-06-01',
  courseEndDate: '2026-06-14', totalSessions: 2, scheduleSlots: [monday]
};
const existing = {
  course_offering_id: 'other', session_date: '2026-06-08', classroom_id: 'R1',
  start_time: '09:30', end_time: '11:00', status: 'scheduled'
};

test('sort weekly slots before applying the session limit, including Sunday', () => {
  const scheduleSlots = [
    { ...monday, weekday: 7 },
    { ...monday, startTime: '11:00', endTime: '12:00' }, monday
  ];
  const result = checkSchedule({ ...request, scheduleSlots, totalSessions: 3 });
  assert.deepEqual(result.sessions.map(s => [s.sequence_no, s.session_date, s.start_time]), [
    [1, '2026-06-01', '09:00'], [2, '2026-06-01', '11:00'], [3, '2026-06-07', '09:00']
  ]);
});

test('detect the first actual room or cohort overlap in the second week', () => {
  const conflict = checkSchedule(request, { classSessions: [existing] });
  assert.match(conflict.message, /classroom.*2026-06-08 09:00-10:00/);
  const otherRoom = { ...existing, classroom_id: 'R2' };
  const offerings = [{ _id: 'other', major_id: 'CS', grade_year: 2025 }];
  assert.match(checkSchedule(request, { classSessions: [otherRoom], offerings }).message, /cohort/);
  assert.ok(checkSchedule(request, { classSessions: [otherRoom], offerings: [
    { ...offerings[0], grade_year: 2024 }
  ] }).ok);
});

test('ignore separate weeks, touching times, cancellations and self-edits', () => {
  for (const change of [{ session_date: '2026-06-15' }, { start_time: '10:00' }, { status: 'cancelled' }]) {
    assert.ok(checkSchedule(request, { classSessions: [{ ...existing, ...change }] }).ok);
  }
  assert.ok(checkSchedule({ ...request, courseOfferingId: 'other' }, { classSessions: [existing] }).ok);
});

test('reject invalid dates, impossible times, internal overlaps and insufficient sessions', () => {
  for (const change of [{ courseStartDate: '2026-02-30' }, { scheduleSlots: [{ ...monday, endTime: '25:00' }] },
    { scheduleSlots: [monday, monday] }, { totalSessions: 3 }]) {
    assert.equal(checkSchedule({ ...request, ...change }).ok, false);
  }
});

test('limit assistant generation settings and discard unrelated inputs', () => {
  assert.deepEqual(normalizeApiSettings({
    provider: 'openai', model: ' custom ', temperature: 9, maxTokens: 99, extra: 'ignored'
  }), { provider: 'openai', model: 'custom', temperature: 2, maxTokens: 256 });
  assert.deepEqual(normalizeApiSettings({ temperature: NaN, maxTokens: Infinity }), {
    provider: 'deepseek', model: 'deepseek-chat', temperature: 0.7, maxTokens: 2048
  });
});
