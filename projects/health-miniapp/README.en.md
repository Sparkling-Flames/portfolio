# Health mini program

[All projects](../../README.en.md) · [中文](README.md) · [Score and report demo](https://sparkle0825.top/?lang=en#weekly) · [Demo source](demo.js)

**2024–2025 · Team project · Vue 3, uni-app, uniCloud, Canvas**

## One weight entry for the profile and the weekly report

Our team built the first WeChat mini program in 2024. Users choose a food and enter a portion to estimate intake. The app estimates exercise expenditure from activity intensity, duration and body weight.

In 2025 I built the weekly report’s cloud function and charts. Changing a profile weight from 64.1 to 64.5 kg also saves a dated weigh-in. The report picks up the latest value for that day. Earlier days remain intact and users only enter their weight once.

The daily checklist looks for food, exercise and weight entries. It marks recorded activities complete and links each missing item to the right form.

## Why did 20 points on the home screen become 10 in the details?

The original screens calculated scores independently. The home screen awarded full intake points at 80–120% of a personal goal. The details screen used 85–115%. A person near either boundary could open the details and see their score change.

In the 2025 refactor, we moved both screens to one scoring function. The [demo](https://sparkle0825.top/?lang=en#weekly) starts with a fictional log of 1,250 kcal against a goal of 1,500 kcal, or 83.3%.

| Intake points for the same log | Home | Details |
| --- | ---: | ---: |
| Before | 20 | 10 |
| Shared rule | 10 | 10 |

This comparison isolates the intake component. The full score also considers body mass index and goal settings. These figures illustrate the program’s behaviour.

## How the weekly report works

The cloud function sums meals and exercise by day but keeps only the latest weigh-in for each date. The report compares the first and last available weights. On returning to the page, users see their last chart while the app fetches current data, even on a slow connection.

![Sample weekly report with food and exercise bars and a weight line](assets/preview.svg)

### Update a record

| Action | December 21 | Weekly effect |
| --- | --- | --- |
| Add 460 kcal | Intake changes from 1,250 to 1,710 kcal | Daily average rises from 1,644 to 1,710 kcal |
| Log 64.5 kg | The new weight replaces 64.1 kg | Weight change goes from zero to +0.4 kg |

The team repository is private. This demo uses fictional records. There is no weigh-in on the 17th. The [demo code](demo.js) calculates the intake score and weekly totals separately, so changing the goal leaves the food log intact.

[Interface](view.js) · [Tests](../../tests/examples.test.js)
