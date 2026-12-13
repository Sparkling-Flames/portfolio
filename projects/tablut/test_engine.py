"""Run with python -m unittest from this directory."""

import unittest

from engine import ATTACK_WEIGHTS, DEFENSE_WEIGHTS, INITIAL, ValueModel, advance, danger, moves
from play import play
from train import load_games, replay


class EngineTests(unittest.TestCase):
    def test_forced_escape_and_replacement(self):
        board = INITIAL
        history = set()
        opening = [
            (27, 28), (22, 23), (3, 21), (58, 56), (77, 59), (49, 50),
            (45, 47), (41, 32), (53, 51), (32, 33), (67, 65), (38, 20),
            (76, 49), (23, 22), (5, 41), (20, 2), (43, 42), (39, 57),
            (37, 39), (2, 38), (28, 30), (38, 29), (36, 39), (29, 38),
            (4, 3), (40, 39),
        ]
        for i, move in enumerate(opening):
            history.add((board, i % 2 == 0))
            board = advance(board, move)
        history.add((board, True))
        depth, _, blocks = danger(board, (41, 23), history, actual_reply=(39, 30))
        self.assertEqual((depth, blocks), (3, 82))
        self.assertEqual(danger(board, (65, 64), history)[0], 0)

    def test_vacated_throne_can_be_crossed_but_not_occupied(self):
        board = advance(INITIAL, (39, 30))
        board = advance(board, (40, 39))
        self.assertEqual(board[40], "X")
        board = advance(board, (39, 48))
        self.assertIn((41, 39), moves(board, False))
        self.assertNotIn((41, 40), moves(board, False))

    def test_both_models_normalise(self):
        for weights in (ATTACK_WEIGHTS, DEFENSE_WEIGHTS):
            model = ValueModel(weights)
            for side in (True, False):
                p = model.probabilities(INITIAL, side)
                self.assertAlmostEqual(sum(p), 1)
                self.assertTrue(all(0 < v < 1 for v in p))

    def test_training_records(self):
        games = load_games()
        self.assertEqual(len(games), 287)
        self.assertEqual(sum(len(s) for s, _ in games[:239]), 7857)
        self.assertEqual(sum(len(s) for s, _ in games), 9843)
        self.assertEqual({r for _, r in games}, {"A", "D", "="})
        with self.assertRaises(ValueError):
            replay({"moves": [0], "winner": "A"})

    def test_complete_game(self):
        board, result, count, reason = play(seconds=2, quiet=True)
        self.assertIn(result, ("A", "D", "="))
        self.assertIn(reason, ("board", "repetition", "no legal moves", "time"))
        self.assertGreater(count, 0)
        self.assertEqual(len(board), 81)
