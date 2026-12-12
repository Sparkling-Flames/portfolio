# WeChat Health Tracker

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Score and report demo](https://sparkle0825.top/#weekly) · [Demo source](demo.js)

**2024–2025 · Team project · Vue 3, uni-app, uniCloud, Canvas**

## Shared records across the app

Our team built the first WeChat mini program in 2024. Users choose a food and enter a portion to estimate intake. The app estimates exercise expenditure from activity intensity, duration and body weight.

In 2025 I developed the weekly aggregation service and Canvas charts. The refactored app saves each profile weight update as a dated measurement. This preserves the history for the report and eliminates duplicate entry.

The daily checklist looks for food, exercise and weight entries. It marks recorded activities complete and links each missing item to the right form.

## Consistent scoring across screens

We consolidated the home and details screens around a shared scoring function. Both now award full intake points at 85–115% of a user’s goal. The earlier home screen used an 80–120% interval.

The [demo](https://sparkle0825.top/#weekly) starts at 83.3% of a sample goal. For this input, the difference between the two intake scores fell from ten points to zero.

| Intake points for the same log | Home | Details |
| --- | ---: | ---: |
| Before | 20 | 10 |
| Shared rule | 10 | 10 |

This comparison isolates the intake component. The full score also considers body mass index and goal settings. These figures illustrate the program’s behaviour.

## Weekly aggregation and caching

The cloud function sums meals and exercise by day but keeps only the latest weigh-in for each date. The report compares the first and last available weights. On returning to the page, users see their last chart while the app fetches current data, even on a slow connection.

![Sample weekly report with food and exercise bars and a weight line](assets/preview.svg)

### Update a record

| Action | December 21 | Weekly effect |
| --- | --- | --- |
| Add 460 kcal | Intake changes from 1,250 to 1,710 kcal | Daily average rises from 1,644 to 1,710 kcal |
| Log 64.5 kg | The new weight replaces 64.1 kg | Weight change goes from zero to +0.4 kg |

The team repository is private. This demo uses fictional records. There is no weigh-in on the 17th. The [demo code](demo.js) calculates the intake score and weekly totals separately, so changing the goal leaves the food log intact.

[Interface](view.js) · [Tests](../../tests/examples.test.js)
