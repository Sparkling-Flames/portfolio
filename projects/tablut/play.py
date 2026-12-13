"""Play a complete Tablut game with the embedded attack and defence models."""

import argparse
from time import perf_counter

from engine import INITIAL, Player, _winner, advance, moves


def notation(square):
    row, col = divmod(square, 9)
    return chr(65 + col) + str(row + 1)


def show(board):
    print("  A B C D E F G H I")
    for i in range(9):
        print(i + 1, " ".join(board[i * 9:i * 9 + 9]))


def ask(board, attack):
    show(board)
    options = {notation(a) + " " + notation(b): (a, b) for a, b in moves(board, attack)}
    while True:
        key = " ".join(input("Move (from to)> ").upper().split())
        if key in options:
            return options[key]
        print("Legal moves:", ", ".join(sorted(options)))


def play(seconds=5, human=None, quiet=False):
    player = Player()
    player._attacker.remaining = player._defender.remaining = seconds
    remaining = {True: seconds, False: seconds}
    board, attack = INITIAL, True
    seen = set()
    while True:
        side = "A" if attack else "D"
        result = _winner(board)
        if result:
            return board, result, len(seen), "board"
        if (board, attack) in seen:
            return board, "=", len(seen), "repetition"
        if next(moves(board, attack), None) is None:
            return board, "=", len(seen), "no legal moves"
        seen.add((board, attack))
        if human == side:
            move = ask(board, attack)
        else:
            choose = player.play_attacker if attack else player.play_defender
            grid = [board[i:i + 9] for i in range(0, 81, 9)]
            start = perf_counter()
            (y, x), (v, u) = choose(grid)
            remaining[attack] -= perf_counter() - start
            if remaining[attack] < 0:
                return board, "D" if attack else "A", len(seen) - 1, "time"
            move = y * 9 + x, v * 9 + u
            if move not in moves(board, attack):
                raise ValueError(f"Illegal engine move {move}")
        if not quiet:
            print(f"{len(seen):3} {side} {notation(move[0])} {notation(move[1])}", flush=True)
        board, attack = advance(board, move), not attack


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--seconds", type=int, default=5, help="total seconds per engine (default 5)")
    parser.add_argument("--human", choices=["A", "D"], help="play one side without a clock")
    parser.add_argument("--quiet", action="store_true", help="hide move list")
    args = parser.parse_args()
    if args.seconds < 1:
        parser.error("--seconds must be positive")
    try:
        board, result, count, reason = play(args.seconds, args.human, args.quiet)
    except (KeyboardInterrupt, EOFError):
        raise SystemExit("Game stopped.")
    show(board)
    print({"A": "Attack wins", "D": "Defence wins", "=": "Draw"}[result],
          f"after {count} plies ({reason})")
