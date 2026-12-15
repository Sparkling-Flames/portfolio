import { readFileSync } from "node:fs";
import { addPair, closeRing } from "./src/editor/editing.ts";
import { project, suggest, validateRing } from "./src/geometry/index.ts";
import { ceiling, heightAt, orthogonal } from "./src/geometry/level.ts";
import type { Ring } from "./src/model.ts";

// Each row gives the horizontal position and the two vertical positions
// of a wall corner in a normalised equirectangular panorama.
const rows: unknown = JSON.parse(readFileSync(process.argv[2] ?? new URL("./room.json", import.meta.url), "utf8"));
if (!Array.isArray(rows) || rows.length < 3) throw new Error("Supply at least three corners.");
let ring: Ring = { id: "room", closed: false, pairs: [] };
for (const row of rows) {
  if (!Array.isArray(row) || row.length !== 3 || !row.every(Number.isFinite)) {
    throw new Error("Expected a numeric [u, ceilingV, floorV] triple.");
  }
  const [u, top, bottom] = row;
  if (u < 0 || u >= 1 || top <= 0 || top >= bottom || bottom >= 1) {
    throw new RangeError("Use 0 <= u < 1 and 0 < ceilingV < floorV < 1.");
  }
  ring = addPair(ring, { u, v: top }, bottom);
}
ring = closeRing(ring);
const issues = validateRing(ring);
if (issues.length) {
  for (const issue of issues) console.error(issue.en);
  process.exitCode = 1;
} else {
  const { result, options } = suggest(ring, { method: "gentle" });
  let levelled = null;
  if (result.ok && !options.edges && orthogonal(result.ring, result.angle)) {
    const first = result.ring.pairs[0];
    const height = heightAt(first, first.top.v);
    if (height !== undefined) levelled = ceiling(result.ring, height).pairs.map(project);
  }
  console.log(JSON.stringify({
    measured: ring.pairs.map(project),
    proposal: result.ok ? result.ring.pairs.map(project) : null,
    levelled,
    issues: result.ok ? [] : result.issues.map(issue => issue.en),
  }, null, 2));
}
