# AI-EMS · Academic Management System

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Website](https://sparkle0825.top/#timetable)

**Students can ask how a university rule applies to their own attendance. Teachers can review the scores and comments behind a course evaluation.** Our team connected the assistant to the same records used by the teaching and administration tools.

<img src="assets/assistant.png" width="48%" alt="The assistant explaining how approved leave affects attendance"> <img src="assets/reviews.png" width="48%" alt="Six ratings in the course evaluation view">

*Student assistant and course evaluation pages rendered offline with sample data.*

## An assistant for students and teachers

- **Students** get answers based on retrieved policy references and their own leave and attendance history. The assistant displays a source title and keeps the context for follow-up questions.
- **Teachers** can ask about a particular course and review anonymous feedback on content, teaching, difficulty, workload, learning outcomes and overall experience.

The uniCloud service retrieves up to three policy references, builds context for the signed-in role and supports DeepSeek and OpenAI. A teacher’s approval updates the class register, attendance rate and follow-up list. The server preserves that approval even if someone saves an older copy of the register.

## My contribution to scheduling

I built the cloud function that turns weekly class patterns into dated sessions. A room can host two courses in the same Monday slot when one finishes before the other begins its teaching weeks. The service checks the actual dates against both room bookings and student timetables. When it finds an overlap, it returns the first affected date, time and reason.

Vue 3 · uni-app · uniCloud · Retrieval-augmented generation

[Scheduling and attendance example](demo.js) · [Tests](../../tests/examples.test.js)
