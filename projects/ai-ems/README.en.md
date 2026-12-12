# AI-EMS academic management

[All projects](../../README.en.md) · [中文](README.md) · [Live demo](https://sparkle0825.top/?lang=en#timetable) · [Demo source](demo.js)

**May 2026 · Team project · Vue 3, uni-app, uniCloud, DeepSeek / OpenAI**

## Explaining an attendance entry

“I requested leave for Monday’s Databases class. Am I still marked absent?” A useful answer needs the school’s policy, the approval status and the attendance entry for that class.

Our team connected **DeepSeek and OpenAI** through a uniCloud function. The assistant uses retrieval-augmented generation (RAG). It ranks material by keyword and title matches, passes up to three results to the selected model and includes records for the user’s role and recent conversation history. Students can see the top source title and ask a follow-up such as “What if I cancel the request?”

**Approval changes the records the assistant can consult.** Here is one class at three stages.

| Request | Attendance | What happened |
| --- | --- | --- |
| Pending | Absent | Submitting the request kept the teacher’s original entry. |
| Approved | On leave | Approval saved the prior status and source, then updated the session. |
| Cancelled | Absent | Cancellation restored the earlier entry. |

A student originally marked late would return to that status instead. The public demo uses fictional records and scripted replies, with no calls to a model.

## My contribution to scheduling

Two classes can both meet in room A at 9 a.m. on Mondays if one runs in weeks 1–8 and the other starts in week 9. Checking the weekly slot alone would flag a conflict.

I wrote a uniCloud function that expands weekly slots into actual dates and orders them chronologically. The schedule takes the required number of sessions and reports any shortfall. Before saving, it checks each session for room and cohort conflicts and returns the date, time and reason for the first clash.

The check skips cancelled sessions and the previous schedule of the offering being edited. A class can start as soon as the previous class ends.

## Change one session

![Two classes overlap in room A for 20 minutes](assets/preview.svg)

In the sample timetable, second-year CS students use room A on Mondays from 09:00 to 10:00 in weeks 1–8.

| New session | Result |
| --- | --- |
| Week 8, 09:40, room A, CS year 3 | Room occupied for another 20 minutes |
| Week 8, 09:40, room B, CS year 2 | Different room, same students |
| Week 8, 10:00, room A, CS year 2 | The previous class has finished. Both the students and the room are free. |
| Week 9, 09:40, room A, CS year 2 | The previous course ended in week 8. Both are free. |

The team repository is private. The public demo runs [`conflict`](demo.js) on sample sessions on different dates.

[Interface](view.js) · [Tests](../../tests/examples.test.js)
