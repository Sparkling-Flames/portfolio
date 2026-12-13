# AI-EMS · Academic Management System

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Website](https://sparkle0825.top/#timetable)

**Students can ask how a university rule applies to their own attendance. Teachers can review the scores and comments behind a course evaluation.** Our team connected the assistant to the same records used by the teaching and administration tools.

<img src="assets/assistant.png" width="48%" alt="A student asking about graduation requirements, with a cited policy"> <img src="assets/reviews.png" width="48%" alt="Six ratings in the academic office course evaluation view">

*Captured from the running AI-EMS H5 app with local test records. The student view shows a saved answer and its source. The academic office view shows six dimensions of course feedback.*

## An assistant for students and teachers

- **Students** get answers based on retrieved policy references and their own leave and attendance history. The assistant displays a source title and keeps the context for follow-up questions.
- **Teachers** can ask about a particular course and review anonymous feedback on content, teaching, difficulty, workload, learning outcomes and overall experience.

The uniCloud service retrieves up to three policy references, builds context for the signed-in role and supports DeepSeek and OpenAI. A teacher’s approval updates the class register, attendance rate and follow-up list. The server preserves that approval even if someone saves an older copy of the register.

## My contribution to scheduling

I built the cloud function that turns weekly class patterns into dated sessions. A room can host two courses in the same Monday slot when one finishes before the other begins its teaching weeks. The service checks the actual dates against both room bookings and student timetables. When it finds an overlap, it returns the first affected date, time and reason.

Vue 3 · uni-app · uniCloud · Retrieval-augmented generation

## Run the scheduling core

[schedule.js](schedule.js) extracts validation, session generation and conflict detection from the `save-admin-course` cloud function. The local adapter accepts the existing offerings and sessions as arrays, so the same checks run without a database. Dates and times use the campus local time zone of the host.

Run from the repository root with Node.js 18 or later.

```sh
node --test projects/ai-ems/core.test.js
```

[Test inputs](core.test.js) cover second-week conflicts, adjacent classes, cancellations and timetable edits. [model-options.js](model-options.js) contains the generation settings from `ask-assistant`. The team's retrieval service, account data and cloud deployment remain private.
