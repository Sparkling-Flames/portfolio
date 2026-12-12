# AI-EMS scheduling

[All projects](../../README.en.md) · [中文](README.md) · [Try it](https://sparkle0825.top/?lang=en#timetable) · [Demo source](demo.js)

**May 2026 · Vue 3 · uni-app · uniCloud**

I built the scheduling checks for a team project. A weekly slot alone cannot tell us whether two courses clash. Two Monday classes can use the same room at the same time if they run in different weeks.

![Two classes sharing room A overlap for 20 minutes](assets/preview.svg)

## From a recurring slot to a dated session

The uniCloud function expands weekly slots into dates, sorts the sessions and takes the required number. If the date range is too short, it reports how many sessions are missing.

For sessions on the same date, I compare the later start with the earlier end. If they overlap, sharing either a room or a cohort triggers a conflict. A cohort is defined by major and year. The check skips cancelled sessions and the previous schedule of the offering being edited.

## Three cases to try

| New session | Result |
| --- | --- |
| 09:40, room A, CS year 3 | Room occupied for another 20 minutes |
| 09:40, room B, CS year 2 | Different room, same students |
| 10:00, room A | The previous class has just finished. The room is free. |

The team repository is private. Drag the slider to run `conflict` on one day of a sample timetable.

[Interface code](view.js) · [Tests](../../tests/examples.test.js)
