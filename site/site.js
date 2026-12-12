const $ = selector => document.querySelector(selector);
const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh';
const t = (zh,en) => lang === 'zh' ? zh : en;
const repository = 'https://github.com/Sparkling-Flames/portfolio';
const cases = [
  {
    key:'weekly', folder:'health-miniapp', tech:'Vue 3 · uni-app · uniCloud · Canvas',
    title:t('健康记录小程序','Health mini program'), kind:t('团队项目 · 2024–2025','Team project · 2024–2025'),
    brief:t('2024 年，我们做了第一版微信小程序，按饮食和运动记录估算热量。后来我在初版上增加了七日周报，用户补记一餐或修改体重，当天的图表和整周统计会一起更新。','The app estimates calories from meals and exercise. I extended our 2024 prototype with a weekly report that puts food, activity and weight on the same timeline.'),
    intro:t('小程序按食物分量估算摄入量，按运动强度、时长和体重估算运动消耗。2025 年，我在团队初版的基础上开发了周报云函数和图表页面。','The app estimates intake from portion sizes and exercise expenditure from intensity, duration and body weight. In 2025 I built the reporting function and charts for our team’s original app.'),
    detail:t('补记昨天的晚餐，周报会把热量加回昨天。早晚各称一次体重，图上则只显示当天最新的读数。周报还会计算日均摄入和首末两次有效称重的差值。','I added up meals and workouts by day and kept the last weight update for each date. The report calculates average daily intake and the difference between the first and last recorded weights.'),
    example:t('七日周报 · 模拟数据','Sample weekly report'),
    note:t('在 21 日加一餐，看看日均摄入变了多少。再记一次体重，图上的最后一个点会随之移动。','Add a snack on the 21st to update the daily average. Log a second weigh-in to move the last point on the chart.'),
    action:t('查看七日周报','Explore the report'),
    demo:weeklyDemo
  },
  {
    key:'timetable', folder:'ai-ems', tech:'Vue 3 · uni-app · uniCloud',
    title:t('AI-EMS 教务系统','AI-EMS academic management'), kind:t('团队项目 · 2026','Team project · 2026'),
    brief:t('教务助手会查阅校规，结合学生本人的课表和考勤作答，并附上出处。我负责排课检查，把整学期的安排逐节核对，找出教室占用和学生撞课的具体时段。','The assistant cites school policies and checks the student’s own timetable and attendance. I built the checks that pinpoint room and student conflicts across the term.'),
    intro:t('学生请一次假，可能涉及好几门课。系统把假条关联到具体课次，批准后逐节更新考勤，撤销时恢复原记录。教务助手还能结合校内规定和学生本人的课表、考勤回答问题。','One absence can span several classes. Approval updates attendance for each affected session. Cancelling leave restores the previous records. An academic assistant draws on school policies and the student’s own timetable and attendance.'),
    detail:t('我负责排课冲突检测。两门课都写着“周一上午”，却可能分属不同教学周。我在云函数里按实际日期逐节核对，保存前就能指出哪一天、哪个时段占用了同一间教室，或让同专业同年级的学生撞课。','I built the scheduling check. Two Monday classes can share a time slot if they run in different weeks. The cloud function checks each date and flags the time and type of conflict before staff save the schedule.'),
    example:t('排课检查 · 模拟课表','Try a scheduling change'),
    note:t('把新课换到 B 教室，再选计算机二年级。教室空出来了，但这批学生还在上课。','Move the new class to room B and select CS year 2. The room is free, but the students are still in class.'),
    action:t('试排一节课','Try scheduling a class'),
    demo:scheduleDemo
  },
  {
    key:'tablut', folder:'tablut', tech:'Python · NumPy · PUCT',
    title:t('Tablut 对弈引擎','Tablut game engine'),kind:t('博弈搜索 · 自我对弈','Game tree search · Self-play'),
    brief:t('受围棋程序 KataGo 启发，我把更多时间留给难分高下的几手棋，并设计了动态反驳算法，专门检查国王能否强行突围。对阵两款公开源码的 Tablut 引擎，执攻 16 战全胜。','Inspired by the Go engine KataGo, I gave close decisions more thinking time. I designed a dynamic refutation search to catch forced escapes. It won all 16 games as attacker against two publicly available Tablut engines.'),
    intro:t('Tablut 的攻方要抓住国王，守方只要把国王送到棋盘边缘就赢。每方整局只有 60 秒。程序会重点推演最有希望的几手棋。如果对手走了预想中的第二招或第三招，之前算过的变化也能接着用。','The attackers must capture the king, while the defenders win by reaching any edge. Each side has 60 seconds for the whole game. The engine explores promising lines in depth and reuses prior work even when the opponent plays the second or third choice.'),
    detail:t('我给攻方设计了“动态反驳”算法。程序选好一招后，会试着替守方找出一条三手内必胜的逃生路线。如果攻方怎么堵都没用，程序就会检查其他走法。守方则用自我对弈训练的模型判断突围机会。','I added a check I call dynamic refutation. Even a move that wins in most lines can let the king force an escape within three plies. If every block fails, the attacker checks alternatives. On defence, a model trained on self-play estimates the chances of breaking out.'),
    result:t('统一规则后，我的程序执攻，对 Kurz 和 Randy Li 的引擎各赢 8 局。第二轮对阵 8 种对手，共 26 胜、2 和、4 负，其中包含对这两款引擎的 8 局。','Playing as attacker under the same rules, my engine went 8–0 against Kurz and 8–0 against Randy Li across two rounds. The second round covered eight opponents, with 26 wins, 2 draws and 4 losses, including eight wins against those two engines.'),
    example:t('第 27 手，82 种应对都拦不住国王','Ply 27 · Why all 82 replies fail'),
    action:t('查看战绩与棋局','Results and replay'),
    demo:tablutDemo
  },
  {
    key:'panorama', folder:'panolayout', tech:'TypeScript · Electron · React · Three.js',
    title:t('PanoLayout 全景标注平台','PanoLayout'),kind:t('三维视觉 · 开发中','3D vision · In development'),
    brief:t('多人独立勾画同一张室内全景图，平台实时生成三维布局，自动对齐每个人的轮廓。我给几何修正加了限制，避免拉平短墙和凹角，方便复核者逐段比对原稿。','The platform builds 3D layouts as people trace the same room independently and aligns their outlines for review. I limited how far the geometry can shift to preserve short walls and recesses.'),
    intro:t('一张全景图里，客厅和走廊隔着一道门。有人把它们画在一起，有人在门口分成两间。PanoLayout 让每个人从空白开始画，实时查看三维布局，还能在同一张图上分别圈出门洞两侧的空间。','A single panorama can show a living room and a hallway. One person might draw them together, another as separate rooms. In PanoLayout, each person starts with an unmarked image, previews the layout in 3D and can trace either side of a doorway separately.'),
    detail:t('PanoAnnotator 先估计房间轮廓，再由人修改。ZInD 的标注流程把多个视角的房间拼成户型图。我关心的是同一张图上，人们对房间边界有哪些不同判断。平台把原始点击、几何调整和专家修订分开保存。','PanoAnnotator starts with an estimated layout for a person to edit. The ZInD workflow combines views into floor plans. I wanted to compare how people interpret the same view, so the platform keeps original clicks, geometric edits and expert revisions separate.'),
    result:t('我用墙角顶部和底部在全景图中的位置匹配不同人的轮廓。即便起笔位置和绘制方向都不同，复核者也能点选同一段墙，看它在每份原稿里是怎么画的。','I match the top and bottom of each corner across drawings. Even if people start at different corners and draw in opposite directions, a reviewer can select a wall and see how each person drew it.'),
    example:t('同一对墙角，三种画法','Two corners, three interpretations'),
    action:t('对比标注原稿','Compare drawings'),
    demo:panoramaDemo
  }
];

if (lang === 'en') {
  document.documentElement.lang='en';
  document.title='Jiawei Zhang · Engineering portfolio';
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset.en);
}
$('#detail-language').onclick=$('#language').onclick=()=>{
  const url = new URL(location.href);
  if (lang==='en') url.searchParams.delete('lang');
  else url.searchParams.set('lang','en');
  location.assign(url);
};
const projects=[...cases].reverse();
$('#projects').innerHTML=projects.map(c=>
  '<a class="card" href="#'+c.key+'"><div class="cover">'+Art.cover[cases.indexOf(c)]+'</div><div class="info">'
  +'<div class="mono">'+c.kind+'</div>'
  +'<h3>'+c.title+'</h3><p>'+c.brief+'</p><div class="tech">'+c.tech+'</div>'
  +'<span class="try">'+c.action+'</span></div></a>').join('');
const milestones=[
  ['2024',t('健康小程序初版','First health app'),
    t('我和团队完成了第一版微信小程序。','My team and I built our first WeChat mini program for health tracking.')],
  ['2025.12',t('七日周报','Weekly reporting'),
    t('我在原有小程序里增加了周报，把分散的日常记录按日期对齐，方便用户回看一周的变化。','I added a weekly report to the existing app so users could compare their daily records over time.')],
  ['2026.05',t('教务排课','Class scheduling'),
    t('我把每周重复的上课安排展开成具体日期，让开在不同教学周的两门课可以共用同一时段和教室。','I checked actual meeting dates so courses running in different weeks could share a room and time slot.')],
  ['2026.11',t('Tablut 攻守策略','Tablut strategies'),
    t('从围棋程序的搜索方法出发，我试了几种下法。让不同版本对阵同一批对手后，我给攻方选了动态反驳，给守方选了自我对弈训练的模型。','I started with ideas from Go programs. Trials against the same opponents led me to use dynamic refutation on attack and a model trained on self-play for defence.')],
  ['2026.12',t('离线标注与复核','Offline annotation and review'),
    t('我把原先依赖服务器的标注平台拆成两个桌面程序。标注者离线绘制，研究者收回文件后可以逐段复核。','I split the hosted workflow into two desktop apps. Annotators work offline and researchers compare the returned drawings wall by wall.')]
];
$('#milestones').innerHTML=milestones.map(([date,title,entry])=>
  '<div class="timeline"><span class="mono">'+date+'</span><b>'+title+'</b><p>'+entry+'</p></div>').join('');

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
  $('#case-number').textContent=c.kind;
  const base=repository+'/blob/main/projects/'+c.folder+'/';
  $('article').innerHTML='<h2 id="case-title">'+c.title+'</h2><p>'+c.intro+'</p>'
    +'<p>'+c.detail+'</p>'+(c.result?'<p>'+c.result+'</p>':'')
    +'<h3>'+c.example+'</h3><div class="demo"></div>'
    +(c.note?'<p>'+c.note+'</p>':'')
    +(c.key==='tablut'?'<details class="analysis"><summary>'+t('查看原项目第 27 手分析图','Original analysis figure for ply 27')+'</summary><img src="projects/tablut/assets/ply27.png" width="1120" height="346" alt="'+t('最初选择、王的回应和实战走法，行列从零开始','Candidate, king reply and played move in zero-based row and column coordinates')+'"></details>':'')
    +'<div class="sources"><a class="text-link" target="_blank" rel="noopener" href="'+base+t('README.md','README.en.md')+'">'+t('项目详解','Project notes')+' ↗</a>'
    +'<a class="text-link" target="_blank" rel="noopener" href="'+base+'demo.js">'+t('演示源码','Demo source')+' ↗</a></div>';
  c.demo($('.demo'));
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
window.addEventListener('hashchange',route);
route();
