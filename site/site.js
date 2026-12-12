const $ = selector => document.querySelector(selector);
const lang = new URLSearchParams(location.search).get('lang') === 'zh' ? 'zh' : 'en';
const t = (zh,en) => lang === 'zh' ? zh : en;
const repository = 'https://github.com/Sparkling-Flames/portfolio';
const cases = [
  {
    key:'weekly', folder:'health-miniapp', tech:'Vue 3 · uni-app · uniCloud · Canvas',
    title:t('健康记录微信小程序','WeChat Health Tracker'), kind:t('团队项目 · 2024–2025','Team project · 2024–2025'),
    brief:t('我基于 2024 年初版开发了七日周报，按日期整合饮食、运动与体重记录。团队统一了跨页评分规则，并将个人资料中的体重更新自动关联到周报。','I built the weekly reporting service and charts for a WeChat app that tracks meals, exercise and weight. Our team unified scoring across screens and linked profile updates to the weight history.'),
    intro:t('团队于 2024 年完成初版，支持按食物分量和运动强度估算热量。2025 年，我负责七日周报的云函数和 Canvas 图表，按日期对齐饮食、运动和体重数据。','Our team built the first version in 2024 to track food, exercise and weight. For the 2025 revision, I implemented a uniCloud function that aggregates seven days of records and built the charts in Canvas.'),
    detail:t('周报按天累计摄入和运动消耗，体重取当天最新记录。更新个人资料时自动保存称重历史，用户无需重复录入。再次打开周报时，页面先显示缓存图表，再用云端数据更新。','The report totals meals and exercise by day and uses the latest weigh-in for each date. Profile updates feed directly into the weight history. Returning users see their cached charts while the app retrieves current data.'),
    result:t('重构后，首页和详情页调用同一个评分函数。以 1,250 千卡摄入量、1,500 千卡目标为例，两个页面的摄入项分差从 10 分降至 0 分。','Both screens now use one scoring function. For the sample intake of 1,250 kcal against a goal of 1,500 kcal, the difference between the two intake scores fell from ten points to zero.'),
    example:t('评分规则对照与七日周报','Scoring comparison and weekly report'),
    action:t('查看评分与周报','Compare scores and reports'),
    demo:weeklyDemo
  },
  {
    key:'timetable', folder:'ai-ems', tech:'Vue 3 · uni-app · uniCloud · RAG',
    title:t('AI-EMS 教务系统','AI-EMS'), kind:t('团队项目 · 2026','Team project · 2026'),
    brief:t('教务助手结合校规与学生本人的考勤记录解释请假结果。老师一次审批即可同步点名表和缺勤提醒。我开发了按实际授课日期检测排课冲突的云函数。','Our AI assistant retrieves university policies and uses student records to explain attendance decisions. I built the scheduling service that detects room and cohort conflicts across teaching weeks.'),
    intro:t('AI-EMS 将请假审批、考勤统计与教务问答关联到具体课次。助手按关键词检索最多 3 条教务资料，结合学生的假条和考勤记录，通过 DeepSeek 或 OpenAI 回答问题并显示参考来源。','AI-EMS links leave requests, attendance and academic advising to individual classes. The assistant retrieves up to three policy references by keyword and combines them with student records in a DeepSeek or OpenAI response. Students can review the source title and ask follow-up questions.'),
    detail:t('教师批准假条后，系统同步更新学生出勤率和教师端的缺勤提醒。批量保存点名表时，云函数会保留已批准的请假状态。学生撤销假条后，系统恢复原考勤记录及其来源。','One approval updates the student’s attendance rate and the teacher’s follow-up list. A second check on the server preserves approved leave when teachers save a class register. Cancellation restores the previous record and its source.'),
    result:t('我负责排课冲突检测。云函数将每周课表展开为实际授课日期，逐节检查教室和同专业同年级学生的时间冲突，允许不同教学周共享同一时段和教室。','I implemented date-based scheduling checks. Expanding recurring classes into actual dates lets groups share rooms in different weeks while flagging overlapping bookings and student timetables.'),
    example:t('考勤联动与排课检查','Attendance and scheduling'),
    action:t('查看师生两端的变化','Compare student and teacher views'),
    demo:academicDemo
  },
  {
    key:'tablut', folder:'tablut', tech:'Python · NumPy · PUCT',
    title:t('Tablut 对弈引擎','Tablut Game Engine'),kind:t('博弈搜索 · 自我对弈','Game tree search · Self-play'),
    brief:t('受围棋程序 KataGo 启发，我为攻方设计了动态反驳搜索，为守方训练了自我对弈估值模型。每方整局 60 秒，执攻对阵两款公开源码的 Java 引擎，16 战全胜。','Inspired by KataGo, I designed a dynamic refutation search for 9 × 9 Tablut. With 60 seconds per side, the attacker won all 16 games against two publicly available Java engines.'),
    intro:t('借鉴围棋程序 KataGo 的搜索思路，我将 PUCT、动态时间分配和搜索树复用用于 9 × 9 Tablut。双方各有 60 秒完成整局，程序在候选着法估值接近或国王即将突围时增加搜索时间。','The engine uses PUCT to explore promising moves and reuses search subtrees between turns. It allocates more time to close decisions and imminent escapes within a 60-second budget per side for the entire game.'),
    detail:t('攻方采用动态反驳搜索，检查候选着法是否允许国王在三手内强制逃脱，并验证替代着法。守方使用自我对弈数据训练三分类逻辑回归模型，估计攻胜、和棋与守胜的概率。','On attack, my dynamic refutation search checks whether the king can force an escape to the edge within three plies. It verifies an alternative before switching moves. On defence, a logistic regression model trained on self-play estimates the probabilities of a win, draw or loss.'),
    result:t('两轮测试中，执攻对阵 Kurz 和 Randy Li 的引擎各 8 战全胜。第二轮对阵 8 种守方，共 26 胜、2 和、4 负，其中包括对这两款引擎的 8 场胜局。相同对手和种子下，动态反驳版得 54/64 分，重训估值版得 50/64 分。','The attacker went 8–0 against each of the Kurz and Randy Li engines over two rounds. In round two, it recorded 26 wins, 2 draws and 4 losses against eight opponents, including eight wins against those two engines. With matched seeds, dynamic refutation scored 54/64 versus 50/64 for the retrained evaluator.'),
    example:t('第 27 手 · 强制逃脱分析','Ply 27 · Detecting a forced escape'),
    action:t('查看实验与复盘','Results and replay'),
    demo:tablutDemo
  },
  {
    key:'panorama', folder:'panolayout', tech:'Electron · React · Three.js · SQLite',
    title:t('PanoLayout 全景标注平台','PanoLayout'),kind:t('三维视觉 · 开发中','3D vision · In development'),
    brief:t('面向多人独立标注与复核的离线三维布局平台。我开发了跨标注者的轮廓匹配和几何约束算法，用 101 张全景图的 199 份手绘稿验证短墙与凹角的保留情况。','I developed a method for aligning 3D room layouts across annotators. I evaluated constraints for preserving short walls and recesses on 199 hand-drawn layouts from 101 panoramas.'),
    intro:t('PanoLayout 支持多人独立标注同一张 360° 全景图。PanoLabel 实时重建三维布局，PanoProject 负责任务分发、结果回收和专家复核。轮廓匹配算法允许不同起点、绘制方向和转角数量，支持逐段追溯原稿。','PanoLayout runs offline as two desktop applications. PanoLabel reconstructs a 3D room as each annotator traces a 360° panorama. PanoProject distributes assignments and aligns the returned outlines for expert review, even when people start at different corners, draw in opposite directions or mark different numbers of turns.'),
    detail:t('PanoAnnotator 以自动估计的布局为编辑起点，ZInD 的标注流程整合多个视角生成户型图。PanoLayout 侧重同一视角下的结构分歧，分别保留原始点击、几何修正和专家参考稿。','PanoAnnotator starts from an estimated layout. The ZInD workflow merges multiple views into floor plans. PanoLayout compares independent readings of one view and preserves the original clicks, geometric edits and expert revisions separately.'),
    result:t('我对 101 张全景图的 199 份历史手绘稿进行了几何回放。一个案例中，正交调整保留了全部墙角，凹口深度却减少约 42%。我加入转折深度与地面位移约束，复测时系统拦截了这次调整。','I replayed 199 hand-drawn layouts from 101 panoramas. In one case, enforcing right angles reduced the depth of a recess by about 42% while retaining every corner. My constraints on recess depth and displacement on the floor plan rejected that adjustment on replay.'),
    example:t('墙段复核与三维投影','Wall review and 3D projection'),
    action:t('对比独立标注','Compare annotations'),
    demo:panoramaDemo
  }
];

if (lang === 'zh') {
  document.documentElement.lang='zh-CN';
  document.title='Jiawei Zhang · 开发作品集';
  document.querySelectorAll('[data-zh]').forEach(el=>el.textContent=el.dataset.zh);
}
$('#detail-language').onclick=$('#language').onclick=()=>{
  const url = new URL(location.href);
  if (lang==='zh') url.searchParams.delete('lang');
  else url.searchParams.set('lang','zh');
  location.assign(url);
};
const projects=[...cases].reverse();
$('#projects').innerHTML=projects.map(c=>
  '<a class="card" href="#'+c.key+'"><div class="cover">'+Art.cover[cases.indexOf(c)]+'</div><div class="info">'
  +'<div class="mono">'+c.kind+'</div>'
  +'<h3>'+c.title+'</h3><p>'+c.brief+'</p><div class="tech">'+c.tech+'</div>'
  +'<span class="try">'+c.action+'</span></div></a>').join('');
const milestones=[
  ['2024',t('微信小程序初版','First WeChat app'),
    t('与团队完成健康记录小程序初版，支持饮食、运动和体重记录。','Built the first version of a WeChat health tracker with my team.')],
  ['2025.12',t('数据汇总与可视化','Reporting and visualisation'),
    t('开发七日周报云函数与 Canvas 图表，按日期整合三类记录，加入本地缓存和后台刷新。','Implemented weekly aggregation, Canvas charts and background refresh for cached reports.')],
  ['2026.05',t('教务系统','Academic scheduling'),
    t('将周期课表展开为实际课次，按日期、教室和学生群体检测整学期的排课冲突。','Developed serverless checks for room and student conflicts across a full teaching term.')],
  ['2026.11',t('博弈搜索与评估','Game tree search'),
    t('在相同对手和随机种子下分别评估攻守策略，选用动态反驳搜索和自我对弈估值模型。','Compared attack and defence strategies separately using matched opponents and random seeds.')],
  ['2026.12',t('三维标注与复核','3D annotation'),
    t('将在线标注流程迁移到两个离线桌面应用，支持多人独立绘制、几何调整和逐墙复核。','Adapted a server-based workflow into two offline desktop tools for independent annotation and wall-by-wall review.')]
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
    +'<h3>'+c.example+'</h3>'
    +(c.key==='tablut'?'<figure class="analysis"><img src="projects/tablut/assets/ply27.png" width="1120" height="346" alt="'+t('红色为首选着法，紫色为国王的回应，绿色为实战着法','Rejected attack, king reply and the alternative played')+'"><figcaption>'
      +t('另一组对局的原始分析图。若走 F5 → F3，国王可走 D5 → D4，攻方随后 82 种应对均无法阻止突围。实战改走 C8 → B8。原图行列从 0 开始。','Original analysis from a separate game. After F5 → F3 and D5 → D4, all 82 replies allow the king to escape. The engine played C8 → B8. The figure uses zero-based rows and columns.')
      +'</figcaption></figure>':'')
    +'<div class="demo"></div>'
    +'<div class="sources"><a class="text-link" target="_blank" rel="noopener" href="'+base+t('README.zh-CN.md','README.md')+'">'+t('项目详解','Project notes')+' ↗</a>'
    +'<a class="text-link" target="_blank" rel="noopener" href="'+base+'demo.js">'+t('演示源码','Demo source')+' ↗</a></div>';
  c.demo($('.demo'));
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
window.addEventListener('hashchange',route);
route();
