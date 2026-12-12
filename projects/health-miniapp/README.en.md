# Health mini program

[All projects](../../README.en.md) · [中文](README.md) · [Try it](https://sparkle0825.top/?lang=en#weekly) · [Demo source](demo.js)

**2024–2025 · Vue 3 · uni-app · uniCloud · Canvas**

My team built the first version of our health mini program in **2024**. In **December 2025** I extended it with a cloud function and charts for the weekly report.

![A sample week of food, exercise and weight records](assets/preview.svg)

## Aligning three kinds of records

I used uniCloud to group entries by seven calendar days ending today in Beijing time. Each date keeps its own position so food, exercise and weight align on the same timeline. The mini program draws the charts using Canvas.

| Record | Daily rule | December 21 in the demo |
| --- | --- | --- |
| Food | Add the calories from all meals | A snack changes 1,250 to 1,710 kcal |
| Exercise | Sum logged exercise calories | Stays at 220 kcal |
| Weight | Keep the latest update | A new measurement replaces 64.1 with 64.5 kg |

## Change a record

Try **Add 460 kcal** and **Log 64.5 kg**. One updates the bars and the other updates the line. Both changes can be undone. The web demo leaves a gap on the 17th to indicate a missing measurement.

The team repository is private. The browser runs `weeklyReport` on sample data. The [tests](../../tests/examples.test.js) cover year boundaries, missing days and edits to previous entries.

[Interface code](view.js) · [Tests](../../tests/examples.test.js)
