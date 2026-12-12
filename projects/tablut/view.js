function tablutDemo(el) {
  const proof=T.refutation(T.position,T.proposed,T.history);
  const safe=!T.refutation(T.position,T.played,T.history);
  el.innerHTML='<div class="demo-nav"><div class="switch"><button>'+t('最初选择','First choice')+'</button><button>'+t('实战走法','Played move')+'</button></div>'
    +'<span class="mono">'+t('橙色棋子是王','The king is orange')+'</span></div>'
    +'<div id="replay"></div><div class="control" id="steps"><button class="mini" id="prev">'+t('上一步','Back')+'</button>'
    +'<strong id="steplabel"></strong><button class="mini" id="next">'+t('下一步','Next')+'</button></div>'
    +'<div class="control" id="branches"><label for="block">'+t('选择攻方应对','Attacker response')+'</label><select id="block">'
    +proof.lines.map(({block},i)=>'<option value="'+i+'">'+(i+1)+' / '+proof.lines.length+' · '+T.notation(block)+'</option>').join('')
    +'</select></div><p class="notice" aria-live="polite"></p>';
  let played=false,step=0;
  function draw() {
    const branch=proof.lines[Number($('#block').value)];
    const sequence=played?[T.played]:[T.proposed,proof.reply,branch.block,branch.win];
    const b=sequence.slice(0,step).reduce(T.advance,T.position);
    const m=sequence[step];
    $('#replay').innerHTML=Art.board(b,m,'replayShade');
    $('#steplabel').textContent=m?(step%2?t('守','Def'):t('攻','Atk'))+' · '+T.notation(m):t('落子后','After move');
    $('#prev').disabled=step===0;
    $('#next').disabled=!m;
    $('#branches').style.display=played?'none':'flex';
    $('.notice').textContent=played && safe ?
      t('攻方改走 C8 → B8，堵住了王的逃生路线。切到“最初选择”，可以查看原来那步棋为什么会输。','C8 → B8 cuts off the escape. Select First choice to see why the original move would lose.') :
      t('若走 F5 → F3，王可以从 D5 移到 D4。此时攻方有 '+proof.lines.length+' 种合法应对，每一种都挡不住王下一手到达边线。',
      'After F5 → F3, the king can move from D5 to D4. Every one of the '+proof.lines.length+' legal responses still lets the king reach an edge on the next move.');
  }
  $('#prev').onclick=()=>{step--;draw()};
  $('#next').onclick=()=>{step++;draw()};
  $('#block').onchange=()=>{step=2;draw()};
  togglePair(el.querySelector('.switch'),i=>{played=!!i;step=0;draw()},1);
}
