# Tablut Game Engine

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Website](https://sparkle0825.top/#tablut)

**One 27 kB Python file. Two lightweight models.** With 60 seconds per side for the entire game, my attacker won all 16 games against two open-source Java engines. Over two rounds it played eight games each against Philipp Kurz’s and Randy Li’s engines under a common ruleset.

## A small model for each side

I trained two three-class logistic regression models on self-play games. Ten features capture the king’s mobility, open paths to the edge and nearby pieces. Each outcome has ten weights and a bias. That gives **33 coefficients per side, 66 in total**. I folded feature normalisation into the coefficients and embedded them in the player. The 27,010-byte source file runs on the Python standard library.

| Fit on saved games | Games | Nonterminal positions |
| --- | ---: | ---: |
| Attack | 239 | 7,857 |
| Defence | 287 | 9,843 |

The defence set includes the attack set. Each game has equal total weight. **Fitting both models took 0.32 seconds** on one CPU thread. Self-play data generation preceded the timed runs. Timing covered feature extraction and 240 optimisation steps per model. I timed five runs after one warm-up on an Intel Core i7-13700H with Python 3.11.7 and NumPy 1.26.4. The median was 0.323 s. The resulting coefficients matched the embedded values to within 10⁻¹⁰.

## Search under a fixed clock

I adapted ideas from the Go engine [KataGo](https://arxiv.org/abs/1902.10565) to 9 × 9 Tablut. The attacker tries to capture the king, while the defender tries to reach an edge. PUCT concentrates search on promising moves. The engine reuses the relevant subtree after a reply and spends more time when the leading candidates are close.

**Dynamic refutation on attack.** A strong average evaluation can hide a forced escape. I reserved part of the search budget to check whether the king can force a win within three plies. The engine switches moves once it proves the danger and verifies a safer alternative.

**Self-play evaluation on defence.** The defender combines the search with the retrained model. In 14 games against matched opponents with the same random seeds, it scored **23/28 points**, compared with **14/28** for basic PUCT.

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

Against the first six strategies based on public code, the attacker recorded **22 wins and 2 draws**. The first two rows account for eight of the 16 wins reported above.

[Search example](demo.js) · [Tests](../../tests/examples.test.js)
