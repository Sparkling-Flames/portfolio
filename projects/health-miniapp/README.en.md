# Health mini program

[All projects](../../README.en.md) · [中文](README.md) · [Weekly report](https://sparkle0825.top/?lang=en#weekly) · [Demo source](demo.js)

**2024–2025 · Team project · Vue 3, uni-app, uniCloud, Canvas**

My team built our first WeChat mini program in 2024. Users record meals and workouts. The app estimates intake from portion sizes and exercise expenditure from activity intensity, duration and body weight.

In December 2025 I added a weekly report to the original app. I built the cloud function and charts so people could compare their food, exercise and weight over the same seven days.

## What counts as a second entry?

Two meals add up. A second weigh-in replaces the previous reading for that day. A meal entered this morning may belong to yesterday.

My uniCloud function groups entries by the date they belong to. It totals food and exercise separately and chooses the most recently updated weight for each date. The app draws the charts in Canvas and calculates the seven-day average intake. If at least two days have weight data, it compares the first and last available measurements.

![Sample weekly report with food and exercise bars and a weight line](assets/preview.svg)

## Update a record

| Action | December 21 | Weekly effect |
| --- | --- | --- |
| Add 460 kcal | Intake changes from 1,250 to 1,710 kcal | Daily average rises from 1,644 to 1,710 kcal |
| Log 64.5 kg | The new weight replaces 64.1 kg | Weight change goes from zero to +0.4 kg |

The team repository is private. This demo uses fictional records. The gap on the 17th marks a missing weigh-in.

[Interface](view.js) · [Tests](../../tests/examples.test.js)
