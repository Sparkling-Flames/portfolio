# Tablut game engine

[All projects](../../README.en.md) · [中文](README.md) · [Replay](https://sparkle0825.top/?lang=en#tablut) · [Demo source](demo.js)

For a computational intelligence course I built a player for 9 × 9 Tablut. Sixteen attackers try to capture a king protected by eight guards. The defenders win if the king reaches any edge. Each side has 60 seconds for the entire game.

## Design

Both sides use PUCT search. I estimated the remaining turns from historical game lengths to allocate time to each move. The engine reuses the relevant subtree after the opponent replies.

**Attack.** A high average score can hide a forced escape. I reserved 23% of the move budget for reviewing candidates. The first pass combines the mean value and the strongest opposing reply. Once the king leaves the throne, even a clear favourite gets checked for a forced escape in one or three plies if time permits. The engine applies the same test to alternatives before switching.

**Defence.** I used self-play positions to fit a three-class logistic regression model for attacker wins, draws and defender wins. Features include king mobility, escape routes and nearby pieces. Positions from one game share its total training weight so a long game cannot dominate the sample. I fitted the model with NumPy and embedded the coefficients in the competition player.

## Separate trials by role

| Role | Schedule | Selected strategy | Comparison |
| --- | --- | --- | --- |
| Attack | Eight defenders, four fresh seeds each, 32 games | Dynamic review, 26 wins, 2 draws, 4 losses, **54/64** | Retrained attacker, 50/64 |
| Defence | 14 games with matched opponents and seeds | Retrained evaluator, 11 wins, 1 draw, 2 losses, **23/28** | Standard PUCT, 14/28 |

A win earned two points and a draw one. The final player switches strategies by role. The field included two Java engines adapted to the course rules.

## A decision at ply 27

![The original candidate, the king’s reply and the move played](assets/ply27.png)

In a separate trial against the Kurz agent, **F5 → F3** would have allowed the king to play **D5 → D4**. All 82 legal attacker responses would then allow the king to reach the edge on its next turn. The attacker switched to **C8 → B8**.

The report figure uses zero-based row and column numbers. The replay labels columns A–I and rows 1–9. Select **Candidate** to explore the alternatives. The course repository is private. The JavaScript example reproduces the recorded position and the bounded tactical check. The [tests](../../tests/examples.test.js) replay the first 26 plies and verify all 82 responses.

[Replay interface](view.js)
