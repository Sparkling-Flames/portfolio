const $ = selector => document.querySelector(selector);
const chinese = new URLSearchParams(location.search).get('lang') === 'zh';
const t = (zh, en) => chinese ? zh : en;
const repository = 'https://github.com/jw-Zhang04/portfolio';
const projects = [
  {
    key: 'panorama', folder: 'panolayout',
    title: t('PanoLayout 全景标注平台', 'PanoLayout'),
    meta: t('开发中', 'In development'),
    tech: 'Electron · React · Three.js · SQLite',
    brief: t('我开发了两款离线桌面工具，供多人独立标注同一个房间。平台自动对齐各份轮廓，让复核者逐段核对墙面、找回少数人画出的转角，并保存专家定稿。',
      'I built PanoLayout to compare independent drawings of the same room. It aligns outlines drawn on a 360° panorama and lets reviewers recover corners missed by the majority before exporting a final layout.'),
    images: [
      [t('projects/panolayout/assets/editor-zh.jpg?v=15','projects/panolayout/assets/editor.jpg?v=15'), t('标注','Annotate'), t('在 PanoLabel 中标出墙角，右侧同步重建带纹理的三维房间。','PanoLabel builds a textured 3D room as each corner is marked.')],
      [t('projects/panolayout/assets/review-zh.jpg?v=15','projects/panolayout/assets/review.jpg?v=15'), t('对照','Compare'), t('粉色原稿在窗边多画了一个转角。蓝色共识轮廓把这段墙连成了直线。','The pink drawing includes an extra corner by the window. The blue consensus outline runs straight past it.')],
      [t('projects/panolayout/assets/group-zh.jpg?v=15','projects/panolayout/assets/group.jpg?v=15'), t('复核','Review'), t('三份练习稿都标出了 A 和 B。两份直接连墙，另一份在中间保留了转角。','All three practice drawings include A and B. Two connect them directly. One includes a corner in between.')]
    ],
    sections: [
      [t('从空白全景开始', 'Independent first drafts'),
       t('PanoAnnotator 从预测布局开始修正，ZInD 将不同视角拼成户型图。在 PanoLabel 中，每个人先独立画出同一张全景图的边界，再预览几何调整。选定一个墙角作为层高基准后，天花板可以整体调平，墙脚保持原位。',
         'PanoAnnotator starts from a predicted layout. ZInD combines views into a floor plan. In PanoLabel, each person traces the same unmarked panorama before seeing geometric suggestions. A single corner can set the ceiling height without moving the floor plan.')],
      [t('逐段复核，保留原稿', 'Reviewing a disputed wall'),
       t('我设计的匹配算法能对齐墙角数量不同的原稿。PanoProject 分别统计有多少份原稿标出两端、有多少份把它们直接连成墙。复核者可以对照照片，选取个人稿或共识的副本修订，记录判断依据并导出定稿。',
         'My matching algorithm aligns drawings with different corner counts. PanoProject counts how many include both endpoints and how many connect them directly. Reviewers can check the photo, edit a copy of a drawing or the consensus, record their reasoning and export the final layout.')]
    ]
  },
  {
    key: 'tablut', folder: 'tablut',
    title: t('Tablut 对弈引擎', 'Tablut Game Engine'),
    meta: '2026',
    tech: t('Python · PUCT · NumPy 训练', 'Python · PUCT · NumPy for training'),
    brief: t('我把围棋程序 KataGo 的搜索思路用在 Tablut 上，设计了能提前识别对手强制突围的动态反驳搜索。整个引擎只需一个 Python 文件和标准库。',
      'I adapted search ideas from the Go engine KataGo and designed a tactical check for forced escapes. Both models and the search fit in one Python file that runs on the standard library alone.'),
    caption: t('每方整局 60 秒，统一规则。执攻对阵 Philipp Kurz 和 Randy Li 的 Java 引擎，各 8 胜。',
      '60 seconds per side per game under a common ruleset. Eight wins each against the Java engines by Philipp Kurz and Randy Li.'),
    sections: [
      [t('攻方如何拦住国王', 'Blocking a forced escape'),
       t('国王离开王座后，即使首选着法评分明显领先，攻方也会预留时间检查这一步是否让国王在接下来三手内必然突围。只有找到能阻断这条路线的替代着法，攻方才会换着。',
         'Once the king leaves the throne, the attacker checks even a clear favourite for a forced escape within the next three plies. It switches moves only after verifying that an alternative blocks the escape.')],
      [t('轻量估值与守方表现', 'Lightweight evaluation'),
       t('我用国王活动范围等 10 个特征，为攻守双方各训练一个逻辑回归模型。用已有自博弈棋谱在单线程 CPU 上拟合两套模型，5 次用时中位数为 0.32 秒。14 局对照中，重训后的守方得分从基础 PUCT 的 14/28 提升至 23/28。',
         'I trained separate logistic regression models for attack and defence on ten features, including king mobility. Fitting both on saved self-play games took 0.32 seconds on one CPU thread (median of five runs). In 14 matched games, the retrained defender scored 23/28 points against a baseline of 14/28 for basic PUCT.')]
    ]
  },
  {
    tabs: [t('学生问答','Assistant'), t('课程评教','Reviews')],
    key: 'timetable', folder: 'ai-ems',
    title: t('AI-EMS 智能教务系统', 'AI-EMS'),
    meta: t('团队项目 · 2026', 'Team project · 2026'),
    tech: 'Vue 3 · uniCloud · DeepSeek · OpenAI',
    brief: t('教务助手把校规和个人记录放在一起查。学生能看到一张假条如何影响自己的出勤率，老师可以按课程查看匿名评教的六项评分和文字反馈。',
      'The AI assistant combines university policies with individual records. Students can check how approved leave affects their attendance. Teachers can review six course ratings alongside anonymous comments.'),
    images: [
      ['projects/ai-ems/assets/assistant.png?v=12', t('学生查询毕业学分要求和规定出处', 'Graduation credit requirements with a policy citation')],
      ['projects/ai-ems/assets/reviews.png?v=12', t('教务端查看课程评教的六项评分', 'Course reviews with six rating dimensions')]
    ],
    caption: t('H5 学生端与教务端 · 本地测试记录', 'Student and administrator views in the H5 app · Test records'),
    sections: [
      [t('一次审批，同步师生两端', 'One approval updates both views'),
       t('教师批准请假后，点名表、学生出勤率和缺勤提醒同步更新。助手通过检索增强生成（RAG）引用相关校规，结合本人的考勤和请假记录回答追问。',
         'Approving leave updates the class register, the student’s attendance rate and the teacher’s follow-up list. The assistant retrieves relevant policies and uses the student’s records to answer follow-up questions with a source reference.')],
      [t('按实际日期排课', 'Scheduling by teaching date'),
       t('我把每周重复的课程展开到实际授课日期，逐节检查教室和学生的时间冲突。上、下半学期的课程可以共用同一教室和时段，真正冲突时能定位到具体日期。',
         'I built a cloud function that checks room and student timetables on each teaching date. Courses in different parts of the term can share a weekly slot. If they overlap, the scheduler identifies the exact date and time.')]
    ]
  },
  {
    tabs: [t('每日概览','Daily'), t('七日周报','Weekly')],
    key: 'weekly', folder: 'health-miniapp',
    title: t('健康记录微信小程序', 'WeChat Health Tracker'),
    meta: t('团队项目 · 2024–2025', 'Team project · 2024–2025'),
    tech: 'Vue 3 · uni-app · uniCloud · Canvas',
    brief: t('饮食、运动和体重只需记录一次，就能同时用于当天评分和一周回顾。我在团队 2024 年初版的基础上开发了七日周报，把每天的热量摄入、运动消耗和体重变化放在一起看。',
      'Daily entries update a personal score and a seven-day report. Building on our first version from 2024, I developed the weekly view that brings food intake, exercise and weight trends together.'),
    images: [
      ['projects/health-miniapp/assets/home.png?v=12', t('小程序首页的个人评分与当天记录', 'Daily score and personal activity overview')],
      ['projects/health-miniapp/assets/report.png?v=12', t('七日热量摄入、运动消耗和体重趋势', 'Seven days of calorie intake, activity and weight')]
    ],
    caption: t('H5 每日概览与七日周报 · 本地测试记录', 'Daily and weekly views in the H5 app · Test records'),
    sections: [
      [t('当天记录自动汇总', 'One log across the app'),
       t('小程序按食物分量估算摄入，结合体重、运动类型和时长估算消耗。每日清单自动勾选已记录的项目，更新个人资料中的体重也会同步生成一条称重记录。',
         'The app estimates intake from portion size and exercise expenditure from body weight, activity and duration. The daily checklist updates as users log entries. A profile weight change also creates a dated weigh-in.')],
      [t('七日周报', 'Weekly reporting'),
       t('2025 年，我开发了周报云函数和 Canvas 体重曲线。服务按天累计饮食与运动，保留每天最后一次称重。再次打开时先显示上次的图表，同时在后台更新。',
         'In 2025 I built the cloud function and Canvas weight chart. The service totals meals and exercise by day and keeps each day’s latest weight. Users can read the cached report while new data loads.')]
    ]
  }
];

if (chinese) {
  document.documentElement.lang = 'zh-CN';
  document.title = 'Jiawei Zhang · 部分项目选集';
  document.querySelectorAll('[data-zh]').forEach(el => el.textContent = el.dataset.zh);
  $('.close').setAttribute('aria-label', '关闭');
}
document.querySelectorAll('.language').forEach(button => {
  button.lang = t('en', 'zh-CN');
  button.onclick = () => {
    const url = new URL(location.href);
    if (chinese) url.searchParams.delete('lang');
    else url.searchParams.set('lang', 'zh');
    location.assign(url);
  };
});

function results() {
  const stats = [
    ['27 kB', t('Python 源码', 'Python source')],
    ['66', t('模型系数', 'Coefficients')],
    [t('0.32 秒', '0.32 s'), t('已有棋谱拟合', 'Fit on saved games')]
  ];
  return `<div class="score">
    <div class="record"><strong>16 – 0</strong><span>${t('执攻对阵两款开源引擎','As attacker against two open-source engines')}</span></div>
    <div class="stats">${stats.map(([number, label]) => `<div><b>${number}</b><span>${label}</span></div>`).join('')}</div>
  </div>`;
}

function media(p, full = false) {
  if (p.key === 'tablut') return results();
  const images = p.key === 'panorama' ? p.images.slice(0, 1) : p.images;
  const shots = images.map(([src, alt]) => `<img src="${src}" alt="${alt}">`).join('');
  if (full && p.key === 'panorama') {
    return `<div class="gallery">${p.images.map(([,label], i) => `<button aria-pressed="${i === 0}">${label}</button>`).join('')}</div><button class="screens panorama" aria-label="${t('缩放编辑器截图', 'Zoom editor image')}" aria-pressed="false">${shots}</button><span class="zoom-hint">${t('轻点放大，左右滑动查看细节','Tap to zoom, then swipe to explore')}</span>`;
  }
  const tabs = full && p.tabs ? `<div class="gallery mobile-tabs">${p.tabs.map((label,i) => `<button aria-pressed="${i === 0}">${label}</button>`).join('')}</div>` : '';
  return `${tabs}<div class="screens ${p.key}">${shots}</div>`;
}

$('#projects').innerHTML = projects.map(p => `
  <a class="project" href="#${p.key}" aria-haspopup="dialog">
    <div class="cover">${media(p)}</div>
    <div class="title"><h3>${p.title}</h3><span>${p.meta}</span></div>
    <p>${p.brief}</p>
    <div class="links"><span>${p.tech}</span><b>${t('查看项目','View project')} →</b></div>
  </a>`).join('');

const dialog = $('dialog');
function closeDetail() {
  if (dialog.open) dialog.close();
  if (projects.some(p => '#' + p.key === location.hash)) {
    history.replaceState(null, '', location.href.split('#')[0]);
  }
}
$('.close').onclick = closeDetail;
dialog.oncancel = event => { event.preventDefault(); closeDetail(); };
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeDetail();
};
function route() {
  const p = projects.find(item => '#' + item.key === location.hash);
  if (!p) return closeDetail();
  $('#case-title').textContent = p.title;
  const file = {panorama:'src/geometry/fit.ts',tablut:'engine.py',timetable:'schedule.js',weekly:'weekly-report.js'}[p.key];
  const core = repository + '/blob/main/projects/' + p.folder + '/' + file;
  const download = p.key === 'panorama' ? `<a href="https://github.com/jw-Zhang04/Panorama-Annotation-Platform/releases/tag/v1.0.0" target="_blank" rel="noopener">${t('Windows 下载','Windows download')} ↗</a>` : '';
  const notes = repository + '/blob/main/projects/' + p.folder + '/' + t('README.zh-CN.md', 'README.md');
  $('article').innerHTML = `
    <figure>${media(p, true)}<figcaption>${p.caption ?? p.images[0][2]}</figcaption></figure>
    <div class="columns">${p.sections.map(([title, body]) => `<section><h3>${title}</h3><p>${body}</p></section>`).join('')}</div>
    <div class="links"><span>${p.tech}</span>${download}<a href="${core}" target="_blank" rel="noopener">${t('核心代码','Source code')} ↗</a><a href="${notes}" target="_blank" rel="noopener">${t('项目说明','Project notes')} ↗</a></div>`;
  const zoom = $('button.panorama');
  const tabs = [...document.querySelectorAll('.gallery button')];
  tabs.forEach((tab, i) => tab.onclick = () => {
    tabs.forEach(item => item.setAttribute('aria-pressed', String(item === tab)));
    if (!zoom) {
      $('figure .screens').classList.toggle('second', i === 1);
      return;
    }
    const [src, alt, caption] = p.images[i];
    zoom.setAttribute('aria-pressed', 'false');
    Object.assign(zoom.querySelector('img'), {src, alt});
    $('figcaption').textContent = caption;
  });
  if (zoom) zoom.onclick = () => {
    zoom.setAttribute('aria-pressed', String(zoom.getAttribute('aria-pressed') !== 'true'));
    zoom.scrollLeft = (zoom.scrollWidth - zoom.clientWidth) / 2;
  };
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
window.addEventListener('hashchange', route);
route();
