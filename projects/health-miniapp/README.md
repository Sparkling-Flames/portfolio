# WeChat Health Tracker

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Website](https://sparkle0825.top/#weekly)

**Daily entries build a seven-day history automatically.** The report puts food intake, activity and weight on the same dates. Users can see how the week unfolded without re-entering their measurements.

<img src="assets/home.png" width="38%" alt="Daily health score and activity overview"> <img src="assets/report.png" width="38%" alt="Weekly intake, exercise and weight charts">

*Daily overview and weekly report pages rendered offline with sample records.*

## 2024 · Daily tracking

Our team’s first version supported food, exercise and weight records. The app estimates intake from portion size and exercise expenditure from activity, duration and body weight.

## 2025 · Weekly reporting

I built the uniCloud function and Canvas weight chart for the second version. The service sums meals and exercise by day, keeps each day’s latest weigh-in and calculates the change between the first and last available measurements. Returning users see their saved charts while the app fetches the latest report.

The team linked the daily checklist, score and weight history. Entering a meal checks it off the list. Updating weight in the profile saves a dated measurement. The overview and detail screens use the same scoring function.

Vue 3 · uni-app · uniCloud · Canvas

[Aggregation example](demo.js) · [Tests](../../tests/examples.test.js)
