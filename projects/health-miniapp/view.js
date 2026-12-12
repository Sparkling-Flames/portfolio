function weeklyDemo(el) {
  const day=i=>'2025-12-'+(15+i);
  const meals=[1560,1840,1650,1510,1940,1760,1250].map((calories,i)=>({consumedAt:day(i),calories}));
  const exercise=[270,440,0,320,260,480,220].map((calories,i)=>({date:day(i),calories}));
  const weights=[64.1,64.3,null,63.8,64.2,64,64.1].flatMap((weight,i)=>weight?[{date:day(i),weight,createdAt:1}]:[]);
  el.innerHTML='<div class="demo-nav"><strong>12.15 — 12.21</strong><span class="mono">'+t('模拟周报','Example week')+'</span></div>'
    +'<div class="summary" aria-live="polite"><span>'+t('日均摄入','Daily average')+' <b id="average"></b></span><span>'+t('体重变化','Weight change')+' <b id="change"></b></span></div>'
    +'<div id="chart"></div><div class="legend"><i style="background:#f15026"></i>'+t('摄入','Food')+'<i style="background:#213b62"></i>'+t('运动消耗','Exercise')+' · kcal <i style="background:#158573"></i>'+t('体重','Weight')+' · kg</div>'
    +'<div class="control"><button class="mini" id="meal"></button><button class="mini" id="weight"></button></div><p class="notice" aria-live="polite"></p>';
  let meal=false,weight=false;
  function draw(){
    const rows=weeklyReport(day(6),meal?[...meals,{consumedAt:day(6),calories:460}]:meals,exercise,
      weight?[...weights,{date:day(6),weight:64.5,createdAt:2}]:weights);
    const average=Math.round(rows.reduce((sum,row)=>sum+row.intake,0)/rows.length);
    const measured=rows.filter(row=>row.weight!==null);
    const delta=measured.length>1?measured.at(-1).weight-measured[0].weight:null;
    $('#average').textContent=average+' kcal';
    $('#change').textContent=delta===null?'—':(delta>0?'+':'')+delta.toFixed(1)+' kg';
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
