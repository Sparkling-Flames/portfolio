function scheduleDemo(el) {
  const fmt=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  const existing={day:'2026-05-11',start:540,end:600,room:'A',major:'CS',year:2};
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
    g+=Art.rect(x(540),36,120,32,6,'#344b92')+Art.rect(x(start),79,120,32,6,c?'#bd421e':'#127364');
    const label=(m,y,room,year)=>'<text x="'+(x(m)+60)+'" y="'+y+'" text-anchor="middle" font-size="16" fill="white">'+room+' · CS'+year+'</text>';
    g+=label(540,57,'A',2)+label(start,100,$('#room').value,$('#year').value);
    if(c) g+=Art.rect(x(Math.max(540,start)),28,2*c.minutes,94,0,'#f1502626');
    $('#schedule').innerHTML=Art.svg('0 0 530 132',g);
    el.querySelector('output').textContent=fmt(start)+'–'+fmt(start+60);
    $('.notice').textContent=c?(c.reason==='room'?t('教室冲突','Room clash'):t('同专业同年级冲突','Cohort clash'))+t('，重叠 '+c.minutes+' 分钟。',' · '+c.minutes+' min overlap.'):t('可以排课。教室和学生的时间都没有冲突。','Available. Both the room and cohort are free.');
  }
  el.oninput=draw;
  $('#boundary').onclick=()=>{$('#start').value=600;draw()};
  draw();
}
