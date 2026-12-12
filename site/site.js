const $ = selector => document.querySelector(selector);
const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh';
const t = (zh,en) => lang === 'zh' ? zh : en;
const repository = 'https://github.com/Sparkling-Flames/portfolio';
const cases = [
  {
    key:'weekly', folder:'health-miniapp', date:'2024–2025', tech:'Vue 3 · uni-app · uniCloud · Canvas',
    title:t('健康记录小程序','Health mini program'), kind:t('团队项目','Team project'),
    brief:t('在 2024 年初版上继续开发，把饮食、运动和体重汇成一张七日趋势图。','I extended our 2024 app with a seven-day chart of meals, workouts and weight.'),
    intro:t('2024 年，我们团队做出了第一版健康小程序。2025 年 12 月，我在初版上继续开发，负责七日周报的云函数和图表。','My team built the first version in 2024. In December 2025, I developed the cloud function and charts for a new weekly report.'),
    note:t('试着在 21 日加一餐，再称一次体重。摄入量增加 460 kcal，体重只保留最新值。图中用模拟记录，17 日没有称重，网页用断线标出空缺。','Add a snack and log a second weigh-in on the 21st. The report adds 460 kcal to intake and keeps the latest weight. The gap on the 17th marks a missing weigh-in in this sample.'),
    demo:weeklyDemo
  },
  {
    key:'timetable', folder:'ai-ems', date:'2026.05', tech:'Vue 3 · uni-app · uniCloud',
    title:t('AI-EMS 教务系统','AI-EMS scheduling'), kind:t('团队项目','Team project'),
    brief:t('把周期课程展开到每个上课日，在保存课表前找出教室和学生的时间冲突。','I checked recurring classes for room and cohort conflicts before the timetable was saved.'),
    intro:t('我负责排课冲突检测。云函数按每周的上课时间生成具体课次，再逐日检查教室和学生。下面这节课占用 A 教室到 10:00，可以试试换教室或改时间。','I built the conflict check for a teaching platform. A cloud function expands weekly classes into dated sessions and checks each room and cohort. Try rescheduling the second class.'),
    note:t('换到 B 教室可以避开教室冲突。如果两门课面向同专业、同年级的学生，还要错开时间。把新课调到 10:00，两班就能先后使用 A 教室。','Switching to room B frees up the room, but students in the same major and year still need separate times. At 10:00 both classes can use room A back to back.'),
    demo:scheduleDemo
  },
  {
    key:'tablut', folder:'tablut', date:'2026.11', tech:'Python · PUCT · NumPy',
    title:t('Tablut 对弈程序','Tablut game engine'),kind:t('计算智能课程项目','Computational intelligence'),
    brief:t('每方整局只有 60 秒。我给攻守双方设计了不同的策略。攻方在落子前检查对手能否突围，守方用自我对弈数据估计局面。','With 60 seconds per side for the entire game, I used a tactical check on attack and a model trained on self-play for defence.'),
    intro:t('攻方要抓住王，守方只要护送王到边线就能赢。我用 PUCT 搜索走法，根据剩余时间和预计步数分配每一步的用时。','The attackers try to capture the king. The defenders win by reaching an edge. I used PUCT search and allocated time by estimating how many turns remained.'),
    detail:t('<p><strong>攻方</strong>在落子前检查王能否在一手或三手内逃脱。对阵 8 种守方程序，32 局取得 26 胜、2 和、4 负。</p><p><strong>守方</strong>用自我对弈数据训练局面评估模型。在相同的 14 局赛程中，重训版拿到 23 分，普通 PUCT 拿到 14 分，满分 28 分。</p><h3>实战复盘 · 第 27 手</h3>','<p><strong>Attack.</strong> I checked whether the king could force an escape in one or three plies. Against eight defending agents, my attacker won 26 games, drew two and lost four.</p><p><strong>Defence.</strong> I trained a position evaluator on self-play games. In a separate 14-game comparison, the retrained defender scored 23/28 and standard PUCT scored 14/28.</p><h3>Game replay · Ply 27</h3>'),
    demo:tablutDemo
  },
  {
    key:'panorama', folder:'panolayout', date:'2026', tech:'TypeScript · Electron · React · Three.js',
    title:t('PanoLayout 全景标注平台','PanoLayout'),kind:t('开发中','In development'),
    brief:t('多人独立标注同一张全景图。复核时可以对比每个人画的房间范围、门洞和墙角，还能查看几何调整前的原稿。','Several people draw the same room independently. Reviewers can compare room boundaries, doorways and original corner positions before geometric adjustments.'),
    intro:t('从客厅能看见餐厅时，有人会把两个空间画在一起，有人会在门口分开。为了研究这种差异，我在做一个支持多人独立标注和复核的离线平台。','When a dining room is visible from the living room, some people draw a single space while others stop at the doorway. I’m building an offline platform to study these differences.'),
    detail:t('<p>PanoAnnotator 先估计房间轮廓，再由人调整。ZInD 的标注流程将多个视角的房间布局对齐，拼成户型图。</p><p>在 PanoLayout 里，每个人从空白画起，可以分房标注，也可以选择是否采纳几何调整。复核者能对照原始点击、调整后的轮廓和其他人的独立作答。</p><h3>多人复核示例</h3>','<p>PanoAnnotator starts with an estimated layout for a person to edit. The ZInD annotation workflow aligns layouts from multiple views to build floor plans.</p><p>In PanoLayout, each person starts with a blank canvas. They can draw rooms separately and decide whether to accept geometric adjustments. Reviewers can compare the original clicks, edited outlines and independent drawings.</p><h3>Comparing independent drawings</h3>'),
    note:t('项目端 PanoProject 负责分发和复核，标注端 PanoLabel 支持离线绘制和三维预览。','PanoProject handles task assignment and review. PanoLabel supports offline drawing and 3D preview.'),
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
  +'<span class="try">'+t('查看项目与演示','Details and demo')+'</span></div></a>').join('');
const milestones=[
  ['2024 — 2025',t('从初版到七日周报','From prototype to reports'),
    t('2024 年我和团队做出了健康小程序初版。2025 年 12 月做周报时，我把一天里的多次进食合计，把多次称重按更新时间排序，只取最新值。','My team built our first health app in 2024. In December 2025 I added weekly reports, summing meals by day and selecting the most recently updated weight.')],
  ['2026.05',t('处理整学期的课表','Scheduling a semester'),
    t('老师改动一门课，可能影响十几次上课安排。我把核对单位细化到每一次课，编辑时排除原来的安排，避免课程和自己冲突。','Editing a recurring class affects several dates. I checked each session separately and excluded the previous schedule for the same course offering.')],
  ['2026.11',t('攻守策略对照实验','Testing both sides'),
    t('我用相同的对手和随机种子比较几种策略，最后把攻方的动态反驳检查和守方的自我对弈模型放进同一个程序。','I tested strategies against the same opponents and seeds, then combined the tactical attacker and the self-play defender in a single program.')],
  ['2026.12',t('把标注工具搬到离线环境','Taking annotation offline'),
    t('原先标注需要连接服务器。我把任务、进度和回件分开保存，标注者可以在本机续做，复核者能区分同一任务的不同版本。','I replaced a server-dependent workflow with task packages, local checkpoints and return files. Annotators can resume work offline and reviewers can distinguish competing submissions.')]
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
  $('#case-number').textContent=c.kind+' · '+c.date;
  const base=repository+'/blob/main/projects/'+c.folder+'/';
  $('article').innerHTML='<h2 id="case-title">'+c.title+'</h2><p>'+c.intro+'</p>'+(c.detail||'')+'<div class="demo"></div>'
    +(c.note?'<p>'+c.note+'</p>':'')
    +(c.key==='tablut'?'<details class="analysis"><summary>'+t('查看原项目第 27 手分析图','Original analysis figure for ply 27')+'</summary><img src="projects/tablut/assets/ply27.png" width="1120" height="346" alt="'+t('原候选、王的回应和实战改手，行列从零开始','Candidate, king reply and played move in zero-based row and column coordinates')+'"></details>':'')
    +(c.key==='panorama'?'':'<small>'+ (c.key==='tablut'?t('课程仓库私有，公开棋谱片段及反驳搜索代码。','Private coursework repository. This replay includes the game excerpt and tactical check.'):t('团队仓库私有，此处使用模拟数据演示我负责的功能。','The team repository is private. This example uses sample data to demonstrate my contribution.'))+'</small>')
    +'<div class="sources"><a class="text-link" target="_blank" rel="noopener" href="'+base+t('README.md','README.en.md')+'">'+t('项目详解','Project notes')+' ↗</a>'
    +'<a class="text-link" target="_blank" rel="noopener" href="'+base+'demo.js">'+t('演示源码','Demo source')+' ↗</a></div>';
  c.demo($('.demo'));
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
window.addEventListener('hashchange',route);
route();
