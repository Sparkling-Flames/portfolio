# Health mini program

[All projects](../../README.en.md) · [中文](README.md) · [Score and report demo](https://sparkle0825.top/?lang=en#weekly) · [Demo source](demo.js)

**2024–2025 · Team project · Vue 3, uni-app, uniCloud, Canvas**

## Why can the same 1,710 kcal earn different scores?

Our team built the first WeChat mini program in 2024. Users select a food and enter its weight to estimate intake. The app estimates exercise expenditure from activity intensity, duration and body weight.

To explain each score, we split it into components. The app calculates body mass index, checks the chosen goal against estimated basal metabolic rate and compares daily intake with that goal. The home screen and score breakdown use the same rules. The breakdown explains which factors affected the result.

For the **intake component**, two goals produce different scores for the same food log.

| Intake | Sample goal | Percentage of goal | Intake score |
| ---: | ---: | ---: | ---: |
| 1,710 kcal | 1,750 kcal | 97.7% | 20 points |
| 1,710 kcal | 1,400 kcal | 122.1% | 10 points |

The app awards full points for this component between 85% and 115% of the goal. The figures illustrate the app’s rules. The demo collects no personal health information.

## My work on weekly reporting

In December 2025 I added a weekly report to the original app. I built the cloud function and charts so users could compare trends across seven days alongside the daily score.

Two meals add up. A second weigh-in replaces the previous reading for that day. A meal entered this morning may belong to yesterday.

My uniCloud function groups entries by the date they belong to. It totals food and exercise separately and chooses the most recently updated weight for each date. The app draws the charts in Canvas and calculates the seven-day average intake. If at least two days have weight data, it compares the first and last available measurements.

![Sample weekly report with food and exercise bars and a weight line](assets/preview.svg)

### Update a record

| Action | December 21 | Weekly effect |
| --- | --- | --- |
| Add 460 kcal | Intake changes from 1,250 to 1,710 kcal | Daily average rises from 1,644 to 1,710 kcal |
| Log 64.5 kg | The new weight replaces 64.1 kg | Weight change goes from zero to +0.4 kg |

The team repository is private. This demo uses fictional records. The gap on the 17th marks a missing weigh-in. The [demo code](demo.js) calculates the intake score and weekly totals separately, so changing the goal leaves the food log intact.

[Interface](view.js) · [Tests](../../tests/examples.test.js)
