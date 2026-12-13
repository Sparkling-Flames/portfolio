# Tablut Game Engine

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Website](https://sparkle0825.top/#tablut)

**One 27 kB Python file. Two lightweight models.** With 60 seconds per side for the entire game, my attacker won all 16 games against two open-source Java engines. Over two rounds it played eight games each against Philipp Kurz’s and Randy Li’s engines under a common ruleset.

## Run a game

The complete [engine](engine.py) includes legal moves, captures, search and the two fitted models. The [command-line player](play.py) supports self-play or a human opponent. Use Python 3.11 or later. From the repository root, run

```sh
cd projects/tablut
python play.py
python play.py --seconds 60
python play.py --human D
python -m unittest -v
```

The default is five seconds per engine for the whole game. The second command uses the original 60-second clock. To play, choose `A` for attack or `D` for defence. Human turns are untimed. Enter a move such as `D1 D3` when playing first. Columns run A–I, rows 1–9 from the top. The king (`K`) escapes at an edge. Pieces slide along open ranks and files and can cross the vacated throne (`X`). Repeating a position with the same side to move or running out of legal moves gives a draw.

## Refit the two models

From this directory, run `python -m pip install numpy` and then `python train.py`. The [training script](train.py) replays [287 self-play games](selfplay.jsonl), checking every move and result. Each move encodes `81 × source + destination` with squares numbered 0–80 in row-major order. The script refits the attacker on the first 239 games and the defender on all 287, then checks every coefficient against the embedded models within an absolute tolerance of 10⁻¹⁰.

## A small model for each side

I trained two three-class logistic regression models on self-play games. Ten features capture the king’s mobility, open paths to the edge and nearby pieces. Each outcome has ten weights and a bias. That gives **33 coefficients per side, 66 in total**. I folded feature normalisation into the coefficients and embedded them in the player. The engine uses only the Python standard library and occupies about 27 kB with Windows line endings.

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

The match table reports earlier trials with external opponents. This release includes the Python player, model fitting and self-play records. The third-party opponents and tournament referee are external to this release.

[Engine tests](test_engine.py)
