# AI-EMS academic management

[All projects](../../README.en.md) · [中文](README.md) · [Live demo](https://sparkle0825.top/?lang=en#timetable) · [Demo source](demo.js)

**May 2026 · Team project · Vue 3, uni-app, uniCloud, DeepSeek / OpenAI**

## One request, two views

A student wants to know whether a particular absence still counts. A teacher approves leave while an older copy of the class register is open. Saving that copy could quietly undo the approval.

We connected the student’s attendance rate, class register and teacher’s follow-up list to the same attendance entry. Students can see the effect of an approval and teachers avoid editing the register a second time.

## How this compares with published university workflows

[Jiangxi Science & Technology Normal University](https://www.jxstnu.edu.cn/info/1011/75761.htm) describes a knowledge-base assistant for staff and students. [Guangzhou Institute of Science and Technology](https://www.gzist.edu.cn/info/1038/13605.htm) describes syncing leave with classroom check-in. [Guangxi University](https://net.gxu.edu.cn/info/1452/3342.htm) documents attendance alerts.

AI-EMS brings these steps together around a single request. We paid particular attention to two cases.

- **An older register is saved after approval.** The teacher interface locks approved leave. The cloud function checks again and skips the entry even if an old form still says absent.
- **The student cancels approved leave.** Approval saves the earlier status and its source. Cancellation restores both, so a late arrival stays a late arrival.

## How one request changes the numbers

In the [demo](https://sparkle0825.top/?lang=en#timetable), a student attended seven of ten Databases classes and requested leave for the last absence.

| Action | Student attendance | Absences seen by the teacher | Flagged |
| --- | --- | --- | --- |
| Request pending | 7 / 10 = 70% | 3 | Yes |
| Teacher approves | 7 / 9 ≈ 78% | 2 | No |
| Teacher saves the register again | 7 / 9 ≈ 78% | 2 | No |
| Student cancels | 7 / 10 = 70% | 3 | Yes |

Approval removes a class from the denominator. The student still attended seven classes. The teacher dashboard flags students with at least three absences across the courses they teach. This example uses one course.

## What the assistant adds

We connected DeepSeek and OpenAI through a uniCloud function. The assistant retrieves up to three references by keyword and title, then combines them with the student’s leave records, attendance and recent conversation. The student can see the first source title and ask a follow-up such as “What if I cancel?”

The demo uses fictional records and scripted replies. The [example code](demo.js) computes the attendance rate and follow-up flag locally. The page makes no model calls.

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
