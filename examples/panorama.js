/* A single vertical corner in an equirectangular image. The camera is
   one unit above the floor. Input coordinates are fractions of image size. */
function projectCorner(top, bottom) {
  const wrap = u => u - Math.floor(u);
  const du = wrap(bottom.u - top.u + 0.5) - 0.5;
  if (Math.abs(du) >= 0.5 - 1e-9 || !(bottom.v > 0.5 && bottom.v < 1)
      || !(top.v > 0 && top.v < bottom.v)) return null;
  const yaw = 2 * Math.PI * (wrap(top.u + du / 2) - 0.5);
  const radius = 1 / Math.tan(Math.PI * (bottom.v - 0.5));
  const h = 1 + radius * Math.tan(Math.PI * (0.5 - top.v));
  return {x:radius * Math.sin(yaw), z:-radius * Math.cos(yaw), h, radius};
}

// One closed outline per draft. The IDs have already been matched across
// drafts. A virtual edge closes a doorway without asserting a physical wall.
function wallEvidence(drafts, a, b) {
  if (a === b) throw new Error('Select two different corners');
  const kinds = drafts.map(({ring, doorwayStart}) => {
    const i = ring.indexOf(a), j = ring.indexOf(b);
    if (i < 0 || j < 0) return 'missing';
    const next = k => (k + 1) % ring.length;
    const start = next(i) === j ? i : next(j) === i ? j : -1;
    if (start < 0) return 'intervening';
    return ring[start] === doorwayStart ? 'doorway' : 'wall';
  });
  const count = kind => kinds.filter(k => k === kind).length;
  return {kinds, both:drafts.length-count('missing'), walls:count('wall')};
}

if (typeof module !== 'undefined') module.exports = {projectCorner, wallEvidence};
