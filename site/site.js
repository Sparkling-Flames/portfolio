const $ = selector => document.querySelector(selector);
const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh';
const t = (zh,en) => lang === 'zh' ? zh : en;
const repository = 'https://github.com/Sparkling-Flames/portfolio';
const cases = [
  {
    key:'weekly', folder:'health-miniapp', tech:'Vue 3 · uni-app · uniCloud · Canvas',
    title:t('健康记录小程序','Health mini program'), kind:t('团队项目 · 2024–2025','Team project · 2024–2025'),
    brief:t('改一次个人资料里的体重，七日周报就能用上这次称重。我们也解决了同一份饮食记录在首页和详情页得分不同的问题。','A weight update in the user’s profile doubles as a weigh-in for the weekly report. We also fixed a discrepancy that gave the same meal log two different scores.'),
    intro:t('我们在 2024 年做出了初版。到了 2025 年重构时，首页和详情页各有一套评分规则。摄入量达到个人目标的 83.3% 时，首页给这一项 20 分，点进详情却只有 10 分。现在两页共用一个计算函数，都会显示 10 分。','We built the first version in 2024. Before our 2025 refactor, the home screen awarded 20 intake points at 83.3% of a personal goal, but the details screen awarded 10. Both now call the same function and show 10.'),
    detail:t('我负责七日周报。用户在个人资料里更新体重时，小程序会同时保存称重记录。同一天吃了两餐，热量相加。早晚称了两次，周报只取当天最新的体重。重新打开周报时，先显示上次的图表，再从云端更新。','I built the weekly report. Editing weight in the profile also saves a dated entry. The report adds up meals but keeps just the latest weight each day. It displays the user’s last chart while fetching fresh data.'),
    example:t('同一条记录，重构前后差在哪？','One food log, before and after the fix'),
    note:t('加一餐，看看当天评分和七日均值怎么变。再改一次体重，周报只更新当天的称重和整周体重变化。','Add a snack to change the score and weekly average. Update the profile weight to see the last reading and weekly weight change update together.'),
    action:t('对比评分，试用周报','Compare scores and update the report'),
    demo:weeklyDemo
  },
  {
    key:'timetable', folder:'ai-ems', tech:'Vue 3 · uni-app · uniCloud · RAG',
    title:t('AI-EMS 教务系统','AI-EMS academic management system'), kind:t('团队项目 · 2026','Team project · 2026'),
    brief:t('学生可以问 AI 教务助手“这次请假算缺勤吗？”老师批假后，出勤率和缺勤提醒一起更新。即使老师再保存一遍全班的点名表，也不会把已批的假改回缺勤。','Students can ask the AI assistant whether a specific absence counts. Approval updates both attendance and the teacher’s follow-up list. Saving the class register again preserves approved leave.'),
    intro:t('查校规能知道怎么请假，学生还想知道自己这节课怎么算。我们把教务资料、个人假条和考勤记录放在一起，让 DeepSeek 或 OpenAI 解释原因。学生能看到参考资料的标题，也可以继续追问。','A policy can explain how to apply for leave. A student also wants to know what happened in one class. The assistant uses DeepSeek or OpenAI with policy references, the student’s request and their attendance record to explain the result.'),
    detail:t('老师只需审批一次，点名表会自动更新。教师端汇总所教课程中累计缺勤至少 3 次的学生，方便老师及时跟进。学生撤销假条时，系统会恢复原来的考勤。','Teachers approve the request once and the register updates. Their dashboard flags students with at least three absences across the classes they teach. Cancelling leave restores the earlier attendance entry.'),
    result:t('我负责排课冲突检查。两门课都在周一上午用同一间教室，只要教学周错开，系统就允许排课。','I built the scheduling checks. Two Monday classes can share a room and time slot if their teaching weeks do not overlap.'),
    example:t('师生考勤与排课','Attendance and scheduling'),
    action:t('查看师生两端的变化','See both sides of a request'),
    demo:academicDemo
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
    t('我在初版上增加了七日周报。用户再次打开页面时，可以先看上次的图表，等新数据传回来再更新。','I added weekly reports that display the last chart while the app fetches fresh records.')],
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
