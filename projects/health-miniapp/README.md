# WeChat Health Tracker

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Website](https://sparkle0825.top/#weekly)

**Daily entries build a seven-day history automatically.** The report puts food intake, activity and weight on the same dates. Users can see how the week unfolded without re-entering their measurements.

<img src="assets/home.png" width="38%" alt="Daily health score and activity overview"> <img src="assets/report.png" width="38%" alt="Weekly intake, exercise and weight charts">

*Screenshots from the running uni-app H5 build. Both pages use the app’s router and local test records.*

## 2024 · Daily tracking

Our team’s first version supported food, exercise and weight records. The app estimates intake from portion size and exercise expenditure from activity, duration and body weight.

## 2025 · Weekly reporting

I built the uniCloud function and Canvas weight chart for the second version. The service sums meals and exercise by day and keeps each day’s latest weigh-in. The report controller compares the first and last available weights. Returning users see their saved charts while the app fetches the latest report.

The team linked the daily checklist, score and weight history. Entering a meal checks it off the list. Updating weight in the profile saves a dated measurement. The overview and detail screens use the same scoring function.

Vue 3 · uni-app · uniCloud · Canvas

## Run the reporting code

[Weekly aggregation](weekly-report.js) extracts the logic from the original `getWeeklyReport` cloud function and report controller. It takes one user’s records as arguments so it can run without a database. This version uses a fixed UTC+8 calendar for the reporting window and for older timestamped meals. Explicit local dates take priority.

[Weight chart](weight-chart.js) contains the point layout and drawing methods from the report page. It accepts a uni-app Canvas context. Missing measurements keep their place on the time axis.

From this directory, run the [tests](report.test.js) with Node.js 18 or newer. No dependencies or login are needed.

```sh
node --test report.test.js
```

The public code covers reporting and charting. The team app, account integration and database stay private.
