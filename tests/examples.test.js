const {test} = require('node:test');
const assert = require('node:assert/strict');
const T = require('../projects/tablut/demo');
const {weeklyReport: weekly, intakePoints, legacyHomePoints} = require('../projects/health-miniapp/demo');
const {conflict, attendanceExample, saveAttendance} = require('../projects/ai-ems/demo');
const {projectCorner:project, wallEvidence} = require('../projects/panolayout/demo');

test('two shared endpoints may have zero supporting wall segments', () => {
  const drafts = ['X','Y','Z'].map(id => ({ring:['A',id,'B','C','D']}));
  const result = wallEvidence(drafts,'A','B');
  assert.equal(result.both,3);
  assert.equal(result.walls,0);
});

test('reversed wraparound and a doorway closing edge stay distinct', () => {
  const drafts = [{ring:['A','X','B','C','D']}, {ring:['A','D','C','B']},
    {ring:['A','B','C','D'],doorwayStart:'A'}, {ring:['A','C','D']}];
  const result = wallEvidence(drafts,'B','A');
  assert.deepEqual(result.kinds,['intervening','wall','doorway','missing']);
  assert.equal(result.both,3);
  assert.equal(result.walls,1);
});

test('the replay is legal and the reply covers every available block', () => {
  const play = (b, side, m) => {
    assert.ok([...T.moves(b,side)].some(([x,y]) => x === m[0] && y === m[1]));
    return T.advance(b,m);
  };
  assert.equal(T.opening.reduce((b,m,i) => play(b,i%2?'D':'A',m),T.initial), T.position);
  const proof = T.refutation(T.position,T.proposed,T.history);
  assert.equal(proof.depth,3);
  assert.deepEqual(proof.reply,[39,30]);
  const b = play(play(T.position,'A',T.proposed),'D',proof.reply);
  const blocks = [...T.moves(b,'A')];
  assert.equal(blocks.length,82);
  assert.deepEqual(proof.lines.map(l => l.block),blocks);
  for (const {block,win} of proof.lines) {
    assert.equal(T.winner(play(play(b,'A',block),'D',win)), 'D');
  }
  play(T.position,'A',T.played);
  assert.equal(T.refutation(T.position,T.played,T.history),null);
});

test('calendar boundaries, missing days, multiple measurements and an edit', () => {
  const date = '2025-12-31';
  const rows = weekly('2026-01-01', [
    {consumedAt:date + ' 12:00',calories:150},
    {consumedAt:date,calories:50},
    {consumedAt:'2025-12-25',calories:10}
  ], [{date,calories:60}], [
    {date,createdAt:1,updatedAt:5,weight:62}, {date,createdAt:3,weight:63}
  ]);
  assert.equal(rows.length,7);
  assert.equal(rows[0].day,'2025-12-26');
  assert.deepEqual(rows[5], {day:date,intake:200,exercise:60,weight:62});
  assert.equal(rows[6].weight,null);
});

test('a new goal changes the intake component without changing the record', () => {
  assert.equal(intakePoints(1250,1750),10);
  assert.equal(intakePoints(1710,1750),20);
  assert.equal(intakePoints(1710,1400),10);
  assert.equal(intakePoints(0,1750),0);
  assert.deepEqual([.7,.85,1.15,1.30,1.31].map(r=>intakePoints(Math.round(2000*r),2000)),[10,20,20,10,-10]);
});

test('the earlier screens disagreed within the narrow band around 82 percent', () => {
  assert.equal(legacyHomePoints(1640,2000),20);
  assert.equal(intakePoints(1640,2000),10);
  assert.equal(intakePoints(1700,2000),legacyHomePoints(1700,2000));
});

test('approved leave changes the denominator and teacher follow-up count', () => {
  const history=[...Array(7).fill('present'),'absent','absent'];
  const step=stage=>attendanceExample(history,'absent',stage);
  assert.deepEqual(step('pending'),{current:'absent',attended:7,counted:10,rate:70,absent:3,flagged:true});
  assert.deepEqual(step('approved'),{current:'on_leave',attended:7,counted:9,rate:78,absent:2,flagged:false});
  assert.equal(saveAttendance('late','present'),'present');
  assert.equal(saveAttendance('on_leave','absent'),'on_leave');
  assert.deepEqual(step('resaved'),step('approved'));
  assert.deepEqual(step('cancelled'),step('pending'));
  assert.equal(attendanceExample(history,'late','cancelled').current,'late');
});

test('touching intervals, shared room or cohort, cancellation and editing', () => {
  const item = {day:'Mon',start:540,end:600,room:'A',major:'CS',year:2,offering:1};
  const check = changes => conflict({...item,offering:2,...changes},[item]);
  assert.equal(check({start:600,end:660}),null);
  assert.equal(check({offering:1}),null);
  assert.equal(check({day:'Tue'}),null);
  assert.equal(check({room:'B',year:3}),null);
  assert.deepEqual(check({room:'B'}),{reason:'cohort',minutes:60});
  assert.deepEqual(check({start:595,major:'Art'}),{reason:'room',minutes:5});
  assert.equal(conflict({...item,offering:2},[{...item,cancelled:true}]),null);
});

test('a corner straddling the seam points backwards, not through the centre', () => {
  const a = project({u:.99,v:.25},{u:.01,v:.75});
  assert.ok(Math.abs(a.x) < 1e-9 && Math.abs(a.z - 1) < 1e-9);
  assert.ok(Math.abs(a.h - 2) < 1e-9);
  assert.equal(project({u:0,v:.2},{u:0,v:.5}),null);
});
