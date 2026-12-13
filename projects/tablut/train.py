"""Refit both value models from the original self-play moves."""

import json
from pathlib import Path
from time import perf_counter

from engine import ATTACK_WEIGHTS, DEFENSE_WEIGHTS, INITIAL, _winner, advance, features, moves

OUTCOMES = ("D", "=", "A")


def replay(game):
    board, attack = INITIAL, True
    seen, states = set(), []
    for packed in game["moves"]:
        move = divmod(packed, 81)
        if _winner(board) or (board, attack) in seen or move not in moves(board, attack):
            raise ValueError(f"Invalid game at ply {len(states) + 1}")
        seen.add((board, attack))
        states.append((board, attack))
        board, attack = advance(board, move), not attack
    result = _winner(board)
    if not result and ((board, attack) in seen or next(moves(board, attack), None) is None):
        result = "="
    if result is None or result != game["winner"]:
        raise ValueError("Inconsistent game outcome")
    return states, result


def load_games():
    with Path(__file__).with_name("selfplay.jsonl").open(encoding="utf8") as data:
        return [replay(json.loads(line)) for line in data]


def fit(games):
    import numpy as np

    x, labels, weights = [], [], []
    for states, result in games:
        positions = states
        for board, attack in positions:
            x.append(features(board, attack))
            labels.append(OUTCOMES.index(result))
            weights.append(1 / len(positions))
    if not x:
        raise ValueError("Training games must contain nonterminal positions")
    x = np.asarray(x, dtype=float)
    w = np.asarray(weights, dtype=float)
    w /= w.sum()
    y = np.eye(3)[labels]
    # Fixed 3% label smoothing permits finite class probabilities in tiny pilots.
    targets = 0.97*y + 0.01
    prior = w @ targets
    mean = w @ x[:, 1:]
    scale = np.maximum(np.sqrt(w @ (x[:, 1:]-mean)**2), 0.15)
    x[:, 1:] = (x[:, 1:] - mean) / scale
    coeff = np.zeros((3, x.shape[1]))
    coeff[:, 0] = np.log(prior)
    for _ in range(240):
        z = x @ coeff.T
        p = np.exp(z-z.max(axis=1, keepdims=True))
        p /= p.sum(axis=1, keepdims=True)
        gradient = ((p - targets)*w[:, None]).T @ x
        gradient[:, 1:] += 0.05*coeff[:, 1:]
        coeff -= 0.25*gradient
    # Fold training normalization into the deployable affine parameters.
    coeff[:, 1:] /= scale
    coeff[:, 0] -= coeff[:, 1:] @ mean
    return coeff

if __name__ == "__main__":
    import numpy as np

    games = load_games()
    for label, batch, expected in (("attack", games[:239], ATTACK_WEIGHTS),
                                   ("defence", games, DEFENSE_WEIGHTS)):
        start = perf_counter()
        weights = fit(batch)
        duration = perf_counter() - start
        np.testing.assert_allclose(weights, expected, rtol=0, atol=1e-10)
        print(label, len(batch), "games,", sum(len(states) for states, _ in batch),
              "positions,", f"{duration:.3f}s, all 33 coefficients verified")
