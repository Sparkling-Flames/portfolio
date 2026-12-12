function academicDemo(el) {
  el.innerHTML='<div class="switch"><button>'+t('请假与考勤','Leave and attendance')+'</button><button>'
    +t('排课检查','Scheduling')+'</button></div><div id="academic-example"></div>';
  togglePair(el.querySelector('.switch'),i=>{
    const panel=$('#academic-example');
    if (i) scheduleDemo(panel);
    else leaveDemo(panel);
  });
}

function leaveDemo(el) {
  const previous=[...Array(7).fill('present'),'absent','absent'];
  const steps=[
    ['pending',t('学生提交假条','Request submitted'),t('假条还在审批中，今天的课仍按原记录计为缺勤。','Your request is pending. Today’s class still counts as an absence.')],
    ['approved',t('老师批准','Request approved'),t('老师已批准。今天这节课从应到课次中扣除，实际出勤次数不变。','Approved leave removes today’s class from the denominator. The number of classes you attended stays the same.')],
    ['resaved',t('老师再次保存点名表','Register saved again'),t('老师重新保存了全班考勤。系统跳过已批假的记录，你的请假仍然有效。','The teacher saved the class register again. The system skipped your approved leave, so it still stands.')],
    ['cancelled',t('学生撤销假条','Request cancelled'),t('你撤销了假条。系统恢复了点名时的缺勤记录，这节课重新计入统计。','You cancelled the request. The original absence is back on the register and counts again.')]
  ];
  el.oninput=null;
  el.innerHTML='<p>'+t('数据库课已上 10 次。前 9 次出勤 7 次、缺勤 2 次。今天点名时又记了一次缺勤。','Databases has met ten times. The student attended seven of the first nine classes and was marked absent again today.')+'</p>'
    +'<div class="control"><label for="leave">'+t('查看进度','Stage')+'</label><select id="leave">'
    +steps.map(([,label],i)=>'<option value="'+i+'">'+(i+1)+'. '+label+'</option>').join('')+'</select></div>'
    +'<div aria-live="polite"><p id="attendance"></p><p id="teacher-note"></p><p class="notice"></p></div>'
    +'<p class="mono">'+t('单门课模拟数据。助手回答为示例，网页不调用模型。','Sample data for one course. The replies are scripted and make no model calls.')+'</p>';
  function draw(){
    const [stage,,reply]=steps[Number($('#leave').value)];
    const a=attendanceExample(previous,'absent',stage);
    const status=a.current==='on_leave'?t('请假','On leave'):t('缺勤','Absent');
    el.querySelector('#attendance').textContent=t('学生端 · '+status+'，出勤率 ','Student · '+status+' · Attendance ')+a.attended+' / '+a.counted+(a.rate*a.counted===100*a.attended?' = ':' ≈ ')+a.rate+'%';
    el.querySelector('#teacher-note').textContent=t('教师端 · 累计缺勤 '+a.absent+' 次，','Teacher · '+a.absent+' absences · ')+
      (a.flagged?t('列入提醒名单','Flagged for follow-up'):t('未达到 3 次提醒线','Below the three-absence threshold'));
    el.querySelector('.notice').textContent=t('教务助手 · ','Assistant · ')+reply;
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
