/* A bounded check for the attacking side. Squares run from A1 at the
   top left to I9 at the bottom right. X is the vacant throne. */
const Tablut = (() => {
  const initial = [
    '...AAA...', '....A....', '....D....', 'A...D...A', 'AADDKDDAA',
    'A...D...A', '....D....', '....A....', '...AAA...'
  ].join('');
  // Attacker vs Kurz, seed 13405. Stop before the 27th ply.
  const opening = [
    [27,28],[22,23],[3,21],[58,56],[77,59],[49,50],[45,47],[41,32],[53,51],
    [32,33],[67,65],[38,20],[76,49],[23,22],[5,41],[20,2],[43,42],[39,57],
    [37,39],[2,38],[28,30],[38,29],[36,39],[29,38],[4,3],[40,39]
  ];
  const proposed = [41,23], played = [65,64];
  const rays = Array.from({length:81}, (_, i) =>
    [[-1,0],[0,-1],[1,0],[0,1]].map(([dy,dx]) => {
      const line = [];
      let y = Math.floor(i / 9) + dy, x = i % 9 + dx;
      while (x >= 0 && x < 9 && y >= 0 && y < 9) {
        line.push(y * 9 + x);
        y += dy;
        x += dx;
      }
      return line;
    })
  );

  function* moves(board, side) {
    const pieces = side === 'A' ? 'A' : 'DK';
    for (let i = 0; i < board.length; i++) {
      if (!pieces.includes(board[i])) continue;
      for (const ray of rays[i]) {
        for (const j of ray) {
          if (board[j] === '.') yield [i,j];
          else if (board[j] !== 'X') break;
        }
      }
    }
  }

  function advance(board, [from,to]) {
    const b = [...board], piece = b[from];
    b[from] = from === 40 ? 'X' : '.';
    b[to] = piece;
    for (const [near,far] of rays[to]) {
      if (far === undefined) continue;
      const victim = b[near], support = b[far];
      let captured = false;
      if (piece !== 'A') {
        captured = victim === 'A' && 'DKX'.includes(support);
      } else if (victim === 'D') {
        captured = 'AX'.includes(support) || (far === 40 && support === 'K'
          && rays[40].filter(([q]) => b[q] === 'A').length === 3);
      } else if (victim === 'K') {
        captured = [31,39,40,41,49].includes(near)
          ? rays[near].every(([q]) => 'AX'.includes(b[q]))
          : support === 'A';
      }
      if (captured) b[near] = '.';
    }
    return b.join('');
  }

  function winner(b) {
    const k = b.indexOf('K');
    if (k < 0) return 'A';
    if (rays[k].some(r => !r.length) || b.indexOf('A') === b.lastIndexOf('A')) return 'D';
    return null;
  }

  const history = new Set();
  let position = initial;
  opening.forEach((move,i) => {
    history.add((i % 2 ? 'D' : 'A') + position);
    position = advance(position,move);
  });
  history.add('A' + position);

  function winningMove(board) {
    for (const m of moves(board,'D')) {
      if (winner(advance(board,m)) === 'D') return m;
    }
  }

  // One reply suffices only if *every* legal block still leaves a win.
  // Return one witness per block, so the reader can inspect the claim.
  function refutation(board, move, seen = new Set()) {
    const after = advance(board,move);
    if (winner(after) === 'D') return {depth:0};
    if (winner(after) || seen.has('D' + after)) return null;
    const immediate = winningMove(after);
    if (immediate) return {depth:1, reply:immediate};
    for (const reply of moves(after,'D')) {
      const next = advance(after,reply);
      if (winner(next) || seen.has('A' + next)) continue;
      const lines = [];
      let escaped = true;
      for (const block of moves(next,'A')) {
        const blocked = advance(next,block);
        const win = !winner(blocked) && blocked !== after && !seen.has('D' + blocked)
          && winningMove(blocked);
        if (!win) {
          escaped = false;
          break;
        }
        lines.push({block,win});
      }
      if (escaped && lines.length) return {depth:3,reply,lines};
    }
    return null;
  }

  const square = i => 'ABCDEFGHI'[i % 9] + (Math.floor(i / 9) + 1);
  const notation = move => move.map(square).join(' → ');
  return {initial, opening, history, position, proposed, played, moves, advance,
    refutation, winner, square, notation};
})();
if (typeof module !== 'undefined') module.exports = Tablut;
