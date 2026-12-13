// AI-EMS · save-admin-course
// The standalone adapter provides the records normally read from uniCloud.
function checkSchedule(payload, { offerings = [], classSessions = [] } = {}) {
  if (!payload.majorId || !Number.isInteger(payload.gradeYear) || !payload.gradeYear) {
    return { ok: false, message: "Specify a major and cohort year." };
  }
  if (!Array.isArray(payload.scheduleSlots) || payload.scheduleSlots.length === 0) {
    return { ok: false, message: "Provide at least one schedule slot." };
  }
  const clock = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
  for (const slot of payload.scheduleSlots) {
    if (!slot || !Number.isInteger(slot.weekday) || slot.weekday < 1 || slot.weekday > 7 ||
        !clock.test(slot.startTime) || !clock.test(slot.endTime)) {
      return { ok: false, message: "Use weekdays 1 to 7 and times in HH:mm." };
    }
  }
  for (const date of [payload.courseStartDate, payload.courseEndDate]) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || formatLocalDate(new Date(date + "T00:00:00")) !== date) {
      return { ok: false, message: "Use valid calendar dates in YYYY-MM-DD." };
    }
  }
  const validation = validateSchedulePayload(payload);
  if (!validation.ok) return validation;
  const currentOffering = payload.courseOfferingId ? { _id: payload.courseOfferingId } : null;
  const proposedOfferingForValidation = {
    _id: currentOffering ? currentOffering._id : "__new_course_offering__",
    major_id: payload.majorId,
    grade_year: payload.gradeYear,
    classroom_id: payload.scheduleSlots[0].classroomId,
    course_start_date: payload.courseStartDate,
    course_end_date: payload.courseEndDate,
    schedule_slots: payload.scheduleSlots,
    total_sessions: payload.totalSessions
  };
  const proposedSessions = generateClassSessions(proposedOfferingForValidation);
  if (proposedSessions.length < payload.totalSessions) {
    return {
      ok: false,
      message: `Date range and schedule slots can generate only ${proposedSessions.length} session(s), fewer than total sessions ${payload.totalSessions}.`
    };
  }
  const conflict = findScheduleConflict({
    proposedSessions,
    currentOfferingId: currentOffering ? currentOffering._id : "",
    classSessions,
    offerings
  });
  if (conflict) {
    return { ok: false, message: conflict };
  }
  return { ok: true, sessions: proposedSessions };
}

function validateSchedulePayload(payload) {
  if (!Number.isInteger(payload.totalSessions) || payload.totalSessions < 1) {
    return { ok: false, message: "Total sessions must be a positive integer." };
  }
  const startAt = Date.parse(`${payload.courseStartDate}T00:00:00`);
  const endAt = Date.parse(`${payload.courseEndDate}T23:59:59`);
  if (!Number.isFinite(startAt) || !Number.isFinite(endAt)) {
    return { ok: false, message: "Course start date and end date must be valid." };
  }
  if (startAt > endAt) {
    return { ok: false, message: "Start date cannot be later than end date." };
  }
  for (const slot of payload.scheduleSlots) {
    if (!slot.classroomId || !slot.weekday || !slot.startTime || !slot.endTime) {
      return { ok: false, message: "Every schedule slot must include weekday, start time, end time and classroom." };
    }
    if (timeToMinutes(slot.endTime) <= timeToMinutes(slot.startTime)) {
      return { ok: false, message: "Each schedule slot end time must be later than start time." };
    }
  }
  for (let leftIndex = 0; leftIndex < payload.scheduleSlots.length; leftIndex += 1) {
    for (let rightIndex = leftIndex + 1; rightIndex < payload.scheduleSlots.length; rightIndex += 1) {
      const left = payload.scheduleSlots[leftIndex];
      const right = payload.scheduleSlots[rightIndex];
      if (
        left.weekday === right.weekday &&
        timeRangesOverlap(left.startTime, left.endTime, right.startTime, right.endTime)
      ) {
        return { ok: false, message: "Schedule slots in the same course cannot overlap." };
      }
    }
  }
  return { ok: true };
}

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function timeToMinutes(value) {
  const parts = String(value || "")
    .split(":")
    .map(Number);
  if (parts.length < 2 || !Number.isFinite(parts[0]) || !Number.isFinite(parts[1])) {
    return -1;
  }
  return parts[0] * 60 + parts[1];
}

function timeRangesOverlap(leftStart, leftEnd, rightStart, rightEnd) {
  return timeToMinutes(leftStart) < timeToMinutes(rightEnd) && timeToMinutes(rightStart) < timeToMinutes(leftEnd);
}

// Same weekly expansion and session order as the cloud function.
// Only fields needed to schedule or compare sessions are retained.
function generateClassSessions(offering) {
  const first = new Date(offering.course_start_date + "T00:00:00");
  const end = new Date(offering.course_end_date + "T00:00:00");
  const slots = normalizeScheduleSlotsFromOffering(offering);
  const sessions = [];
  for (
    let cursor = new Date(first.getTime());
    cursor.getTime() <= end.getTime();
    cursor.setDate(cursor.getDate() + 1)
  ) {
    const uniWeekday = cursor.getDay() === 0 ? 7 : cursor.getDay();
    for (const slot of slots) {
      if (Number(slot.weekday) !== uniWeekday) {
        continue;
      }
      const sessionDate = formatLocalDate(cursor);
      const session = {
        course_offering_id: offering._id,
        major_id: offering.major_id || "",
        grade_year: Number(offering.grade_year || 0),
        classroom_id: slot.classroomId || "",
        weekday: Number(slot.weekday || 1),
        start_time: slot.startTime,
        end_time: slot.endTime,
        status: "scheduled",
        session_date: sessionDate,
        session_start_at: Date.parse(sessionDate + "T" + slot.startTime + ":00"),
        session_end_at: Date.parse(sessionDate + "T" + slot.endTime + ":00")
      };
      sessions.push(session);
    }
  }
  return sessions
    .sort((left, right) => Number(left.session_start_at || 0) - Number(right.session_start_at || 0))
    .slice(0, Number(offering.total_sessions || 0))
    .map((session, index) => ({ ...session, sequence_no: index + 1 }));
}

function normalizeScheduleSlotsFromOffering(offering) {
  const explicit = Array.isArray(offering.schedule_slots) ? offering.schedule_slots : [];
  const slots = explicit.length
    ? explicit
    : [
        {
          weekday: offering.class_weekday,
          startTime: offering.class_start_time,
          endTime: offering.class_end_time,
          classroomId: offering.classroom_id
        }
      ];
  return slots
    .map(slot => ({
      weekday: Number(slot.weekday || slot.class_weekday || 0),
      startTime: slot.startTime || slot.start_time || "",
      endTime: slot.endTime || slot.end_time || "",
      classroomId: slot.classroomId || slot.classroom_id || ""
    }))
    .filter(slot => slot.weekday && slot.startTime && slot.endTime && slot.classroomId);
}

function findScheduleConflict({ proposedSessions, currentOfferingId, classSessions, offerings }) {
  const offeringMap = mapById(offerings);
  for (const proposed of proposedSessions) {
    for (const existing of classSessions || []) {
      if (!existing || existing.status === "cancelled") continue;
      const existingOfferingId = existing.course_offering_id || "";
      if (currentOfferingId && existingOfferingId === currentOfferingId) continue;
      if (existing.session_date !== proposed.session_date) continue;
      if (!timeRangesOverlap(proposed.start_time, proposed.end_time, existing.start_time, existing.end_time)) continue;
      const existingOffering = offeringMap.get(existingOfferingId) || {};
      const sameCohort =
        existingOffering.major_id === proposed.major_id &&
        Number(existingOffering.grade_year || 0) === Number(proposed.grade_year || 0);
      const existingClassroomId = existing.classroom_id || existingOffering.classroom_id || "";
      const classroomConflict =
        proposed.classroom_id && existingClassroomId && proposed.classroom_id === existingClassroomId;
      if (sameCohort || classroomConflict) {
        const reason = classroomConflict ? "classroom" : "cohort";
        return `Schedule conflict (${reason}) on ${proposed.session_date} ${proposed.start_time}-${proposed.end_time}.`;
      }
    }
  }
  return "";
}

function mapById(items) {
  return new Map(items.map(item => [item._id, item]));
}

module.exports = { checkSchedule };
