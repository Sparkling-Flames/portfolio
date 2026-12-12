function academicDemo(el) {
  el.innerHTML='<div class="switch"><button>'+t('AI 教务助手','AI assistant')+'</button><button>'
    +t('排课检查','Scheduling')+'</button></div><div id="academic-example"></div>';
  togglePair(el.querySelector('.switch'),i=>{
    const panel=$('#academic-example');
    if (i) scheduleDemo(panel);
    else leaveDemo(panel);
  });
}

function leaveDemo(el) {
  const examples=[
    [t('审批中','Pending'),t('缺勤','Absent'),
      t('你已经提交了假条，老师还没批准。这节课暂时保留原来的缺勤记录。','Your request is awaiting approval. This class still has the original absence on record.')],
    [t('已批准','Approved'),t('请假','On leave'),
      t('老师已批准这张假条，周一的数据库课已改记为请假。','Your request was approved. Monday’s Databases class now shows approved leave.')],
    [t('已撤销','Cancelled'),t('缺勤','Absent'),
      t('假条撤销后，系统恢复了审批前的考勤。这节课原来记的是缺勤。','Cancelling leave restored the attendance entry from before approval. You were originally marked absent.')]
  ];
  el.oninput=null;
  el.innerHTML='<p class="mono">'+t('示例数据与预设回答，网页不调用模型。','Sample records and scripted replies. This demo makes no model calls.')+'</p>'
    +'<p><strong>'+t('“我请了假，周一的数据库课还算缺勤吗？”','“I requested leave for Monday’s Databases class. Am I still marked absent?”')+'</strong></p>'
    +'<div class="control"><label for="leave">'+t('假条状态','Request status')+'</label><select id="leave">'
    +examples.map(([status],i)=>'<option value="'+i+'">'+status+'</option>').join('')+'</select></div>'
    +'<div aria-live="polite"><p id="attendance"></p><p class="notice"></p></div>'
    +'<p class="mono">'+t('参考资料 · 请假与考勤管理办法（示例）','Source · Sample leave and attendance policy')+'</p>';
  function draw(){
    const [,status,reply]=examples[Number($('#leave').value)];
    el.querySelector('#attendance').textContent=t('5 月 11 日 · 数据库 · 考勤为','May 11 · Databases · ')+status;
    el.querySelector('.notice').textContent=reply;
  }
  $('#leave').onchange=draw;
  draw();
}

function scheduleDemo(el) {
  const fmt=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  const existing={day:'2026-05-11',start:540,end:600,room:'A',major:'CS',year:2};
  el.innerHTML='<p>'+t('计算机二年级在第 1 至 8 周的周一上午 9:00 至 10:00 使用 A 教室。试着把新课排到第 9 周。','Year 2 CS students use room A on Mondays from 09:00 to 10:00 in weeks 1–8. Try moving the new class to week 9.')+'</p>'
    +'<div class="control"><label for="week">'+t('新课日期','Class date')+'</label><select id="week">'
    +'<option value="2026-05-11">'+t('第 8 周 · 5 月 11 日','Week 8 · May 11')+'</option><option value="2026-05-18">'+t('第 9 周 · 5 月 18 日','Week 9 · May 18')+'</option></select></div>'
    +'<div id="schedule"></div><div class="control"><label for="start">'+t('新课开始','Start')+'</label><input type="range" min="510" max="660" step="5" value="580" id="start"><output for="start"></output></div>'
    +'<div class="control"><select id="room" aria-label="教室 / Room"><option value="A">'+t('教室 A','Room A')+'</option><option value="B">'+t('教室 B','Room B')+'</option></select>'
    +'<select id="year" aria-label="年级 / Cohort"><option value="3">'+t('计算机三年级','CS year 3')+'</option><option value="2">'+t('计算机二年级','CS year 2')+'</option></select>'
    +'<button class="mini" id="boundary">'+t('试试 10:00','Try 10:00')+'</button></div><p class="notice" aria-live="polite"></p>';
  function draw(){
    const start=Number($('#start').value);
    const day=$('#week').value;
    const c=conflict({day,major:'CS',start,end:start+60,room:$('#room').value,year:Number($('#year').value)},[existing]);
    const x=m=>24+2*(m-480);
    let g='';
    for(let i=8;i<=12;i++) g+=Art.line([x(i*60),26],[x(i*60),125],'#d8deec')+'<text x="'+x(i*60)+'" y="16" text-anchor="middle" font-size="15" fill="#536079">'+i+':00</text>';
    g+=Art.rect(x(start),79,120,32,6,c?'#bd421e':'#127364');
    const label=(m,y,room,year)=>'<text x="'+(x(m)+60)+'" y="'+y+'" text-anchor="middle" font-size="16" fill="white">'+room+' · CS'+year+'</text>';
    if(day===existing.day) g+=Art.rect(x(540),36,120,32,6,'#344b92')+label(540,57,'A',2);
    else g+='<text x="25" y="57" font-size="16" fill="#526079">'+t('这一天没有原来的课','No existing class on this date')+'</text>';
    g+=label(start,100,$('#room').value,$('#year').value);
    if(c) g+=Art.rect(x(Math.max(540,start)),28,2*c.minutes,94,0,'#f1502626');
    $('#schedule').innerHTML=Art.svg('0 0 530 132',g);
    el.querySelector('output').textContent=fmt(start)+'–'+fmt(start+60);
    el.querySelector('.notice').textContent=c?(c.reason==='room'?t('教室冲突','Room clash'):t('同专业同年级冲突','Cohort clash'))+t('，重叠 '+c.minutes+' 分钟。',' · '+c.minutes+' min overlap.'):t('可以排课。教室和学生的时间都没有冲突。','Available. Both the room and cohort are free.');
  }
  el.oninput=draw;
  $('#boundary').onclick=()=>{$('#start').value=600;draw()};
  draw();
}
