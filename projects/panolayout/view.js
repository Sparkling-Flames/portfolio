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
