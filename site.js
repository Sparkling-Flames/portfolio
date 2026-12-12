const $ = selector => document.querySelector(selector);
const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh';
const t = (zh,en) => lang === 'zh' ? zh : en;
const repository = 'https://github.com/Sparkling-Flames/portfolio';
const cases = [
  {
    key:'weekly', date:'2025.12', tech:'Vue 3 · uni-app · uniCloud',
    title:t('健康记录小程序','Health mini program'), kind:t('团队项目','Team project'),
    brief:t('把一周的饮食、运动和体重记录放到同一条时间线上。','A week of meals, exercise and weigh-ins on one timeline.'),
    entry:t('做周报时，我把记录分成两类。饮食和运动按天相加，体重按更新时间取最后一条。','I used different rules for events and measurements. Meals accumulate over a day, while the latest weigh-in replaces earlier ones.'),
    intro:t('我在团队里负责七日周报的云函数和图表页面。同一天吃了两顿饭，摄入量应该相加。体重记了两次，周报只取最后更新的值。','I built the cloud function and charts for the weekly report. Two meals on the same day add together. Two weigh-ins on the same day call for a different rule. Only the latest entry belongs on the chart.'),
    note:t('这里用的是虚构记录。没有称重的日期留空，折线在这里断开。运动消耗只统计录入的运动项目。','All entries are fictional. Missing weigh-ins leave a gap in the line. Exercise calories only cover recorded activities.'),
    demo:weeklyDemo
  },
  {
    key:'timetable', date:'2026.05', tech:'JavaScript · uniCloud',
    title:t('AI-EMS 教务系统','AI-EMS'), kind:t('团队项目','Team project'),
    brief:t('一门课十点结束，另一门十点开始。它们能用同一间教室吗？','Can two classes share a room if one ends just as the other starts?'),
    entry:t('我给团队的教务系统加入排课冲突检查，把每周课表展开到具体日期再比较。','I added checks for room and cohort clashes after expanding weekly slots to specific dates.'),
    intro:t('我参与开发教务系统，负责排课冲突检查。系统把每周重复的课展开到具体日期，再看同一间教室或同专业、同年级的学生是否被重复安排。','I worked on the scheduling checks in a team project. After expanding recurring classes into individual dates, the system checks for double bookings of a room or a student cohort. A cohort shares a major and a year.'),
    note:t('时间段包含开始时刻，到结束时刻就释放教室。保存修改时，还要跳过已取消的课和正在编辑的开课记录。','Intervals include the start time and exclude the end. The check skips cancelled sessions and the offering being edited.'),
    demo:scheduleDemo
  },
  {
    key:'tablut', date:'2026.11', tech:'Python · PUCT',
    title:t('Tablut 棋局搜索','Tablut search'), kind:t('算法设计','Algorithm design'),
    brief:t('先选出一手棋，再站到对手那一边，试着推翻它。','Pick a move, then try to refute it from the other side of the board.'),
    entry:t('我在对局日志里保留原候选和改手，回到同一局面，逐一检查攻方还能怎样阻止王逃走。','I logged the original candidate and the move played so I could replay a decision and check every possible block.'),
    intro:t('攻方要困住王，守方只要让王走到边线就能赢。我在 PUCT 搜索和固定复核之后加了动态反驳检查。时间允许时，它会尝试证明守方接下来一手或三手内能赢，再检查其他候选。','The attackers must trap the king. The defenders can win by reaching an edge. I added a tactical check after PUCT search and the initial review. When time allows, it looks for a forced win in one or three plies for the defenders, then checks alternatives.'),
    note:t('这是对阵 Kurz 程序、种子 13405 的第 27 手。每版各下 16 局，固定版得 14 分，动态版得 26 分，满分 32 分。动态检查只直接改过这一手，两版在对应的对局中都赢了。整组分差还需要其他证据解释。','This is ply 27 against Kurz, seed 13405. Over 16 games per version, the fixed review scored 14 out of 32 and the dynamic review scored 26. This was the only direct override, and both versions won their respective games for this pairing. The override alone cannot explain the score gap.'),
    demo:tablutDemo
  },
  {
    key:'panorama', date:'2026.12', tech:'Electron · React · Three.js',
    title:t('PanoLayout 全景标注','PanoLayout'), kind:t('离线试标版 1.2.1','Pilot build 1.2.1'),
    brief:t('三份图都标出了 A 和 B，能推断它们之间有一段墙吗？','Three outlines share corners A and B. How many show a wall between them?'),
    entry:t('我把标注工具拆成两个离线程序。标注者交回文件后，复核者可以从一段墙追溯到每份原稿。','I split the workflow into two offline apps. Reviewers can trace a proposed wall back to each original drawing.'),
    intro:t('我把房间布局标注和复核做成了两个离线程序。复核时，两个墙角在合并图上相邻，原稿里却可能隔着一个转角。为此我把“都标了两端”和“直接画了墙”分开统计。','I built two offline apps for drawing and reviewing room layouts. Two corners can become neighbors in a merged outline even when every original drawing has a turn between them. I count shared endpoints and direct walls separately.'),
    note:t('Windows 试标版由 PanoProject 分发和回收任务，PanoLabel 保存原始点击，并让标注者预览、采纳或撤销正交规整建议。1.2.1 还限制手选范围内的位移，超限时保留原稿。','In the Windows pilot, PanoProject distributes tasks and collects results. PanoLabel keeps original clicks while annotators preview, accept or undo right-angle adjustments. Version 1.2.1 also limits displacement for manually selected walls and keeps the original if the limit is exceeded.'),
    demo:panoramaDemo
  }
];

if (lang === 'en') {
  document.documentElement.lang='en';
  document.title='Sparkling Flames · Engineering portfolio';
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset.en);
}
$('#detail-language').onclick=$('#language').onclick=()=>{
  const url = new URL(location.href);
  if (lang==='en') url.searchParams.delete('lang');
  else url.searchParams.set('lang','en');
  location.assign(url);
};
const num = i=>'0'+(i+1);
const projects=[...cases].reverse();
$('#projects').innerHTML=projects.map((c,i)=>
  '<a class="card" href="#'+c.key+'"><div class="cover">'+Art.cover[cases.indexOf(c)]+'</div><div class="info">'
  +'<div class="split mono"><span>'+num(i)+' / '+c.kind+'</span><b aria-hidden="true">↗</b></div>'
  +'<h3>'+c.title+'</h3><p>'+c.brief+'</p><div class="tech">'+c.tech+'</div></div></a>').join('');
$('#milestones').innerHTML=cases.map(c=>
  '<a class="timeline" href="#'+c.key+'"><span class="mono">'+c.date+'</span><b>'+c.title+'</b><p>'+c.entry+'</p><span>↗</span></a>').join('');

function togglePair(el, onSelect, initial=0) {
  const buttons=[...el.querySelectorAll('button')];
  function select(i) {
    buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
    onSelect(i);
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i));
  select(initial);
}
const T=Tablut;
togglePair($('#choice'),i=>{
  const move=i?T.played:T.proposed;
  $('#board').innerHTML=Art.board(T.position,move,'shade');
  $('#board').ariaLabel=t('复盘第 27 手','Replay ply 27')+' · '+T.notation(move);
  $('#move').textContent=T.notation(move);
},1);

const dialog=$('#detail');
const closeDetail=()=>{
  if (dialog.open) dialog.close();
  if (cases.some(c=>location.hash==='#'+c.key)) {
    history.replaceState(null,'',location.pathname+location.search);
  }
};
dialog.querySelector('.close').onclick=closeDetail;
dialog.oncancel=event=>{event.preventDefault();closeDetail()};
dialog.onclick=event=>{
  if (event.target!==dialog) return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) closeDetail();
};
function route() {
  const i=projects.findIndex(c=>'#'+c.key===location.hash);
  if (i===-1) return closeDetail();
  const c=projects[i];
  $('#case-number').textContent=num(i)+' / '+c.kind+' · '+c.date;
  $('article').innerHTML='<h2 id="case-title">'+c.title+'</h2><p>'+c.intro+'</p><div class="demo"></div>'
    +'<p>'+c.note+'</p><div class="sources"><a class="text-link" target="_blank" rel="noopener" href="'+repository+'/blob/main/examples/'+c.key+'.js">'+t('示例源码','Demo source')+' ↗</a>'
    +(c.key==='panorama'?'<a class="text-link" target="_blank" rel="noopener" href="https://github.com/Sparkling-Flames/Panorama-Annotation-Platform/blob/main/desktop/src/consensus/index.ts#L43-L79">'+t('桌面版墙段判断','Desktop implementation')+' ↗</a>':'')+'</div>';
  c.demo($('.demo'));
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
window.addEventListener('hashchange',route);
route();

function tablutDemo(el) {
  const proof=T.refutation(T.position,T.proposed,T.history);
  const safe=!T.refutation(T.position,T.played,T.history);
  el.innerHTML='<div class="demo-nav"><div class="switch"><button>'+t('原候选','Candidate')+'</button><button>'+t('实战改手','Played')+'</button></div>'
    +'<span class="mono">'+t('橙色为王','Orange king')+'</span></div>'
    +'<div id="replay"></div><div class="control" id="steps"><button class="mini" id="prev">'+t('上一步','Back')+'</button>'
    +'<strong id="steplabel"></strong><button class="mini" id="next">'+t('下一步','Next')+'</button></div>'
    +'<div class="control" id="branches"><label for="block">'+t('选择攻方应对','Attacker response')+'</label><select id="block">'
    +proof.lines.map(({block},i)=>'<option value="'+i+'">'+(i+1)+' / '+proof.lines.length+' · '+T.notation(block)+'</option>').join('')
    +'</select></div><p class="notice" aria-live="polite"></p>';
  let played=false,step=0;
  function draw() {
    const branch=proof.lines[Number($('#block').value)];
    const sequence=played?[T.played]:[T.proposed,proof.reply,branch.block,branch.win];
    const b=sequence.slice(0,step).reduce(T.advance,T.position);
    const m=sequence[step];
    $('#replay').innerHTML=Art.board(b,m,'replayShade');
    $('#steplabel').textContent=m?(step%2?t('守','Def'):t('攻','Atk'))+' · '+T.notation(m):t('落子后','After move');
    $('#prev').disabled=step===0;
    $('#next').disabled=!m;
    $('#branches').style.display=played?'none':'flex';
    $('.notice').textContent=played && safe ?
      t('改走 C8 → B8。逐一检查守方的回应后，没有找到三手内的强制胜法。','C8 → B8 was played. The search found no forced defender win in the next three plies.') :
      t('若走 F5 → F3，王可以从 D5 移到 D4。此时攻方有 '+proof.lines.length+' 种合法应对，每一种都挡不住王下一手到达边线。',
      'After F5 → F3, the king can move from D5 to D4. Every one of the '+proof.lines.length+' legal responses still lets the king reach an edge on the next move.');
  }
  $('#prev').onclick=()=>{step--;draw()};
  $('#next').onclick=()=>{step++;draw()};
  $('#block').onchange=()=>{step=2;draw()};
  togglePair(el.querySelector('.switch'),i=>{played=!!i;step=0;draw()});
}

function weeklyDemo(el) {
  const day=i=>'2025-12-'+(15+i);
  const meals=[1560,1840,1650,1510,1940,1760,1250].map((calories,i)=>({consumedAt:day(i),calories}));
  const exercise=[270,440,0,320,260,480,220].map((calories,i)=>({date:day(i),calories}));
  const weights=[64.1,64.3,null,63.8,64.2,64,64.1].flatMap((weight,i)=>weight?[{date:day(i),weight,createdAt:1}]:[]);
  el.innerHTML='<div class="demo-nav"><strong>12.15 — 12.21</strong><span class="mono">'+t('模拟周报','Example week')+'</span></div>'
    +'<div id="chart"></div><div class="legend"><i style="background:#f15026"></i>'+t('摄入','Food')+'<i style="background:#213b62"></i>'+t('运动消耗','Exercise')+' · kcal <i style="background:#158573"></i>'+t('体重','Weight')+' · kg</div>'
    +'<div class="control"><button class="mini" id="meal"></button><button class="mini" id="weight"></button></div><p class="notice" aria-live="polite"></p>';
  let meal=false,weight=false;
  function draw(){
    const rows=weeklyReport(day(6),meal?[...meals,{consumedAt:day(6),calories:460}]:meals,exercise,
      weight?[...weights,{date:day(6),weight:64.5,createdAt:2}]:weights);
    let g='';
    const label=(x,y,v)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="15" fill="#536079">'+v+'</text>';
    for(let i=0;i<3;i++) {
      const y=176-70*i;
      g+=Art.line([47,y],[474,y],'#d6dbe3')+label(22,y+5,1000*i)+label(495,y+5,(63.5+i*.5).toFixed(1));
    }
    let last;
    rows.forEach(({day,intake,exercise,weight},i)=>{
      const x=76+61*i;
      g+=Art.rect(x-17,176-intake*.07,18,intake*.07,3,'#f15026')+Art.rect(x+4,176-exercise*.07,11,exercise*.07,3,'#213b62');
      g+=label(x,200,day.slice(-2));
      if(weight===null){last=null;return}
      const p=[x,176-(weight-63.5)*140];
      if(last) g+=Art.line(last,p,'#158573',3);
      g+=Art.dot(...p,5,'#158573');
      last=p;
    });
    $('#chart').innerHTML=Art.svg('0 0 520 215',g);
    $('#meal').textContent=meal?t('撤销加餐','Undo snack'):t('加餐 +460 kcal','Add 460 kcal');
    $('#weight').textContent=weight?t('撤销体重更新','Undo weigh-in'):t('再记一次 64.5 kg','Log 64.5 kg');
    const end=rows[6];
    $('.notice').textContent='12.21  ·  '+t('摄入 ','Food ')+end.intake+' kcal · '+t('运动 ','Exercise ')+end.exercise+' kcal · '+end.weight+' kg';
  }
  $('#meal').onclick=()=>{meal=!meal;draw()};
  $('#weight').onclick=()=>{weight=!weight;draw()};
  draw();
}

function scheduleDemo(el) {
  const fmt=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  const existing={day:'Mon',start:540,end:600,room:'A',major:'CS',year:2};
  el.innerHTML='<div class="demo-nav"><strong>'+t('周一 · 已有课程','Monday · existing class')+'</strong><span class="mono">09:00–10:00 · A · CS2</span></div>'
    +'<div id="schedule"></div><div class="control"><label for="start">'+t('新课开始','Start')+'</label><input type="range" min="510" max="660" step="5" value="580" id="start"><output for="start"></output></div>'
    +'<div class="control"><select id="room" aria-label="教室 / Room"><option value="A">'+t('教室 A','Room A')+'</option><option value="B">'+t('教室 B','Room B')+'</option></select>'
    +'<select id="year" aria-label="年级 / Cohort"><option value="3">'+t('计算机三年级','CS year 3')+'</option><option value="2">'+t('计算机二年级','CS year 2')+'</option></select>'
    +'<button class="mini" id="boundary">'+t('试试 10:00','Try 10:00')+'</button></div><p class="notice" aria-live="polite"></p>';
  function draw(){
    const start=Number($('#start').value);
    const c=conflict({...existing,start,end:start+60,room:$('#room').value,year:Number($('#year').value)},[existing]);
    const x=m=>24+2*(m-480);
    let g='';
    for(let i=8;i<=12;i++) g+=Art.line([x(i*60),26],[x(i*60),125],'#d8deec')+'<text x="'+x(i*60)+'" y="16" text-anchor="middle" font-size="15" fill="#536079">'+i+':00</text>';
    g+=Art.rect(x(540),36,120,32,6,'#344b92')+Art.rect(x(start),79,120,32,6,c?'#ef522e':'#158573');
    if(c) g+=Art.rect(x(Math.max(540,start)),28,2*c.minutes,94,0,'#f1502626');
    $('#schedule').innerHTML=Art.svg('0 0 530 132',g);
    el.querySelector('output').textContent=fmt(start)+'–'+fmt(start+60);
    $('.notice').textContent=c?(c.reason==='room'?t('教室冲突','Room clash'):t('同专业同年级冲突','Cohort clash'))+t('，重叠 '+c.minutes+' 分钟。',' · '+c.minutes+' min overlap.'):t('可以排课。教室和学生的时间都没有冲突。','Available. Both the room and cohort are free.');
  }
  el.oninput=draw;
  $('#boundary').onclick=()=>{$('#start').value=600;draw()};
  draw();
}

function panoramaDemo(el) {
  el.innerHTML='<div class="switch"><button>'+t('墙段复核','Wall evidence')+'</button><button>'
    +t('墙角投影','Projection')+'</button></div><div id="experiment"></div>';
  togglePair(el.querySelector('.switch'),i=>{
    if (i) projectionDemo($('#experiment'));
    else wallDemo($('#experiment'));
  });
}

function wallDemo(el) {
  const presets = [
    [{ring:['A','X','B','C','D']},{ring:['A','D','C','B']},{ring:['A','B','C','D'],doorwayStart:'A'}],
    ['X','Y','Z'].map(turn=>({ring:['A',turn,'B','C','D']}))
  ];
  const labels = {intervening:t('另有转角','Extra turn'),wall:t('直接连墙','Wall'),doorway:t('门洞封口','Doorway')};
  el.innerHTML='<div class="control"><label for="preset">'+t('合成原稿','Sample set')+'</label>'
    +'<select id="preset"><option value="0">'+t('三种画法','Three interpretations')+'</option><option value="1">'
    +t('各有一个转角','Three extra turns')+'</option></select></div><div class="outlines"></div><p class="notice" aria-live="polite"></p>';
  function draw(){
    const drafts = presets[Number($('#preset').value)];
    const result = wallEvidence(drafts,'A','B');
    el.querySelector('.outlines').innerHTML=result.kinds.map((kind,i)=>{
      const turn=[[55,16],[82,60],[100,16]][i];
      const a=[23,37],b=[129,37],ink='#20395a',orange='#dc4727';
      let g=Art.path('M23 37V112H129V37','fill="none" stroke="'+ink+'" stroke-width="3"');
      if(kind==='intervening'){
        g+=Art.line(a,turn,ink,3)+Art.line(turn,b,ink,3)+Art.dot(...turn,5,ink);
      }else if(kind==='wall') g+=Art.line(a,b,orange,5);
      else g+=Art.path('M23 37H129','stroke="'+ink+'" stroke-width="3" stroke-dasharray="6 5"');
      g+=Art.dot(...a,5,orange)+Art.dot(...b,5,orange)
        +'<g fill="'+ink+'" font-size="17" text-anchor="middle"><text x="23" y="23">A</text><text x="129" y="23">B</text></g>';
      return '<div>'+Art.svg('0 0 152 125',g)+labels[kind]+'</div>';
    }).join('');
    el.querySelector('.notice').textContent=t(
      result.both+' 份原稿都有 A 和 B，直接连墙的有 '+result.walls+' 份。'+(result.walls?'虚线只用来封闭门洞。':'每份原稿都在两点之间多画了一个角。'),
      'Both corners appear in all '+result.both+' drawings. '+(result.walls?'Only one shows a direct wall. The dashed line closes a doorway.':'None shows a direct wall. Every drawing has a turn between A and B.'));
  }
  $('#preset').onchange=draw;
  draw();
}

function projectionDemo(el) {
  el.innerHTML='<div class="demo-nav"><strong>'+t('墙角侧视图','Corner in side view')+'</strong><span class="mono">'+t('相机高度 = 1','Camera height = 1')+'</span></div><div id="plan"></div>'
    +'<div class="control"><label for="floor">'+t('墙脚俯角','Depression')+'</label><input id="floor" type="range" min="14" max="55" value="28"><output for="floor"></output></div><p class="notice"></p>';
  function draw(){
    const angle=Number($('#floor').value);
    const {h,radius}=projectCorner({u:.5,v:.4},{u:.5,v:.5+angle/180});
    const x=58+radius*96, y=243-h*96;
    let g=Art.line([20,243],[475,243],'#17243b',2)+Art.line([58,147],[58,243],'#8390a0',2);
    g+=Art.path('M58 147L'+x+' '+y+'V243Z','fill="#cfebe3"');
    g+=Art.path('M20 147H475','stroke="#566982" stroke-dasharray="6 6"');
    g+=Art.line([58,147],[x,y],'#158573',2)+Art.line([58,147],[x,243],'#158573',2);
    g+=Art.line([x,243],[x,y],'#17243b',5)+Art.dot(x,y,7,'#f15026')+Art.dot(x,243,7,'#f15026')+Art.dot(58,147,9,'#17243b');
    $('#plan').innerHTML=Art.svg('0 0 490 260',g);
    el.querySelector('output').textContent=angle+'°';
    $('.notice').textContent=t('水平距离 ','Horizontal distance ')+radius.toFixed(2)+t(' · 墙高 ',' · Wall height ')+h.toFixed(2)
      +t('。墙脚越靠近地平线，推算出的距离越大。',' · Moving the floor point closer to the horizon increases the estimated distance.');
  }
  $('#floor').oninput=draw;
  draw();
}
