# Tablut game engine

[All projects](../../README.en.md) · [中文](README.md) · [Replay](https://sparkle0825.top/?lang=en#tablut) · [Demo source](demo.js)

**With 60 seconds per side for the entire game, my attacker won all 16 games against two publicly available Tablut engines.** Across two rounds it played eight games each against Philipp Kurz’s and Randy Li’s Java engines, adapted to the same rules.

Sixteen attackers try to capture the king on a 9 × 9 board. Eight guards try to get the king to any edge. Those different goals led me to use a different strategy for each side.

## What I took from Go

Reading about [AlphaGo Zero](https://deepmind.google/blog/alphago-zero-starting-from-scratch/) and [KataGo](https://arxiv.org/abs/1902.10565), I was interested in how a program decides which moves deserve more thought. On a one-minute clock, an opening move and a threatened escape should rarely take the same amount of time.

I used PUCT to explore promising lines in depth. The engine estimates the remaining turns from earlier games and spends more time when the top moves are close or the king threatens to escape. Even if the opponent plays the second or third choice, the engine can reuse the corresponding branch when the board and move history match.

## Dynamic refutation on attack

A move can look good in most simulations and still lose to a single reply.

![The first choice at ply 27, the king’s reply and the move played](assets/ply27.png)

At ply 27 against Kurz, the attacker initially preferred **F5 → F3**. The king could reply **D5 → D4**. The attacker would still have **82 legal responses**, but every one would let the king reach an edge on the very next turn. The engine spotted the escape before playing and switched to **C8 → B8**.

I reserved 23% of the attacker’s time per move for review. A first pass weighs the average evaluation against the opponent’s strongest reply. With time left, the engine checks whether the king can force an escape within one or three plies. It changes the move only if it proves the loss and verifies an alternative that avoids the threat.

Select **First choice** in the [replay](https://sparkle0825.top/?lang=en#tablut) to try any of the 82 responses. The figure uses zero-based rows and columns. The replay uses A–I and 1–9. The [tests](../../tests/examples.test.js) reconstruct the position from the first 26 plies and check every response.

## Evaluating the king’s chances on defence

I trained a three-class logistic regression model on self-play games. It estimates the probabilities of an attacker win, a draw and a defender win from features including king mobility, clear paths to the edge and nearby pieces. Each game has equal total training weight so long games do not dominate the sample. I trained the model with NumPy and embedded the coefficients in the player.

## Matched games

In round two, both attackers faced the same eight defenders with four fresh seeds per opponent. Results are wins / draws / losses from the attacker’s perspective. A win earns two points and a draw one.

| Defender | Dynamic refutation | Retrained evaluator |
| --- | ---: | ---: |
| Philipp Kurz | 4 / 0 / 0 | 4 / 0 / 0 |
| Randy Li | 4 / 0 / 0 | 4 / 0 / 0 |
| easyAI search | 4 / 0 / 0 | 2 / 0 / 2 |
| UCT search | 4 / 0 / 0 | 4 / 0 / 0 |
| tLut evaluation, greedy | 4 / 0 / 0 | 4 / 0 / 0 |
| tLut evaluation, deeper search | 2 / 2 / 0 | 3 / 0 / 1 |
| Basic PUCT | 3 / 0 / 1 | 2 / 0 / 2 |
| Retrained defender | 1 / 0 / 3 | 2 / 0 / 2 |
| **32 games** | **26 / 2 / 4** | **25 / 0 / 7** |
| **Points** | **54 / 64** | **50 / 64** |

The first six strategies use publicly available code. My attacker recorded **22 wins and 2 draws** against them. The first two rows account for eight of the 16 games across both rounds. Both attackers swept those two engines. Most of the difference in round two came against easyAI and basic PUCT.

In a separate 14-game defence trial with matched opponents and seeds, the retrained defender recorded **11 wins, 1 draw and 2 losses for 23/28 points**. Basic PUCT scored 14/28. I chose dynamic refutation on attack and the retrained evaluator on defence.

The ply 27 example comes from a separate game. See the [position and tactical check](demo.js) and [replay interface](view.js).
