# AI-EMS academic management

[All projects](../../README.en.md) · [中文](README.md) · [Try scheduling a class](https://sparkle0825.top/?lang=en#timetable) · [Demo source](demo.js)

**May 2026 · Team project · Vue 3, uni-app, uniCloud**

One day of leave can affect three different classes. AI-EMS identifies those sessions and updates attendance for each one when the teacher approves the request. Cancelling it restores each record’s previous status and source.

Administrators, students and teachers work from the same schedule. An academic assistant retrieves relevant school policies and combines them with timetable and attendance information available to the current user. It lists the documents it consulted.

## My contribution to scheduling

Two classes can both meet in room A at 9 a.m. on Mondays if one runs in weeks 1–8 and the other starts in week 9. Checking the weekly slot alone would flag a conflict.

I wrote a uniCloud function that expands weekly slots into actual dates and orders them chronologically. The schedule takes the required number of sessions and reports any shortfall. Before saving, it checks each session for room and cohort conflicts and returns the date, time and reason for the first clash.

The check skips cancelled sessions and the previous schedule of the offering being edited. A class can start as soon as the previous class ends.

## Change one session

![Two classes overlap in room A for 20 minutes](assets/preview.svg)

Second-year computer science students are in room A from 09:00 to 10:00 in the sample timetable.

| New session | Result |
| --- | --- |
| 09:40, room A, CS year 3 | Room occupied for another 20 minutes |
| 09:40, room B, CS year 2 | Different room, same students |
| 10:00, room A, CS year 2 | The previous class has finished. Both the students and the room are free. |

The team repository is private. The public demo runs [`conflict`](demo.js) on one day of a sample timetable.

[Interface](view.js) · [Tests](../../tests/examples.test.js)
