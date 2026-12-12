/* Vector illustrations for the project index and board replay. */
const Art = (() => {
  const ink = '#17243b', hot = '#fa542c', paper = '#fffdf4';
  const svg = (size, body) => '<svg viewBox="' + size + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body + '</svg>';
  const tag = (type,attrs,body='') => '<'+type+' '+attrs+'>'+body+'</'+type+'>';
  const path = (d,attrs) => '<path d="'+d+'" '+attrs+'/>';
  const at = (x,y,inside) => tag('g','transform="translate('+x+' '+y+')"', inside);
  const trace = p => 'M' + p.map(pair=>pair.join(',')).join('L');
  const shape = (p,fill,stroke=ink,w=1.5) => path(trace(p)+'Z','fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"');
  const line = (a,b,color=ink,width=1) => path(trace([a,b]),'stroke="'+color+'" stroke-width="'+width+'"');
  const rect = (x,y,w,h,r,c) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
  const dot = (x,y,r,color) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
  function token(piece) {
    const [cap,base,stroke] = piece === 'A' ? ['#354766','#162134','#131e30']
      : piece === 'D' ? [paper,'#c4c8c7','#233451'] : ['#ff6e3f','#c53b1c','#a62715'];
    const h = piece === 'K' ? 22 : 12;
    return '<ellipse cx="3" cy="4" rx="17" ry="10" fill="#1f354b" opacity=".19"/>'
      + path('M-16 0v-'+h+'h32v'+h+'a16 9.7 0 0 1-32 0Z','fill="'+base+'" stroke="'+stroke+'" stroke-width="1.6"')
      + '<ellipse cy="-'+h+'" rx="16" ry="9.7" stroke="'+stroke+'" stroke-width="1.6" fill="'+cap+'"/>'
      + path('M-12 -'+(h+2)+'a14 8 0 0 1 24 0','fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="1.2"')
      + (piece === 'K' ? path('M-8 -26l4 3 4-5 4 5 4-3-2 7H-6Z','fill="white"') : '');
  }
  function board(b, move, id) {
    const pt = (x,y,z=0) => [310+(x-y)*30, 38+(x+y)*18+z];
    const centre = i => pt(i%9+.5,Math.floor(i/9)+.5);
    const edge = [pt(0,0),pt(9,0),pt(9,9),pt(0,9)];
    let g = '<defs><filter id="'+id+'" x="-30%" y="-60%" width="170%" height="230%"><feGaussianBlur stdDeviation="11"/></filter></defs>';
    g += '<g filter="url(#'+id+')" opacity=".27">'+shape(edge.map(([x,y])=>[x+3,y+31]),'#47516f','none')+'</g>';
    for (let i=0; i<=9; i+=9) {
      g += '<g stroke-dasharray="4 6">'+line(pt(-1.3,i),pt(10.3,i),'#9ca7b9')+line(pt(i,-1.3),pt(i,10.3),'#9ca7b9')+'</g>';
    }
    const wall = (a,b,c) => shape([a,b,[b[0],b[1]+19],[a[0],a[1]+19]],c,ink,2);
    g += wall(edge[3],edge[2],'#b4bdce') + wall(edge[2],edge[1],'#8393ae');
    g += shape(edge,paper,ink,2.4);
    for (let y=0;y<9;y++) for (let x=0;x<9;x++) {
      const i=y*9+x;
      const color = move?.[1]===i ? '#ffb296' : move?.[0]===i ? '#ffd1bd' :
        i===40 ? '#9faed0' : (x+y)%2 ? '#dfe6f3' : paper;
      g += shape([pt(x,y),pt(x+1,y),pt(x+1,y+1),pt(x,y+1)],color,'#42506a',.9);
    }
    for (let i=0;i<9;i++) {
      const label=(text,[x,y])=>tag('text','x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="#394a67" font-size="15" font-weight="600" font-family="monospace"',text);
      g+=label('ABCDEFGHI'[i],pt(i+.5,9.55,18))+label(i+1,pt(9.55,i+.5,18));
    }
    for (let i=0;i<b.length;i++) {
      if ('ADK'.includes(b[i])) g+=at(...centre(i), token(b[i]));
    }
    if (move) {
      const [x,y] = centre(move[0]), [u,v] = centre(move[1]);
      const from = b[move[0]] === 'K' ? 28 : 16;
      const h = Math.abs(u-x) > 45 ? 77 : 59;
      const d = 'M'+x+' '+(y-from)+' Q'+(x+u)/2+' '+(Math.min(y,v)-h)+' '+u+' '+(v-5);
      g+=path(d,'fill="none" stroke="white" stroke-width="6"')+path(d,'fill="none" stroke="'+hot+'" stroke-width="3.6"');
      g+=dot(x,y-from,4,hot)+dot(u,v-4,5,hot);
      g+=path('M'+(u-8)+' '+(v-14)+'l8 10 8-10','fill="none" stroke="'+hot+'" stroke-width="3.4" stroke-linecap="round"');
    }
    return svg('0 0 620 418',g);
  }

  function weekly() {
    let s=rect(45,30,185,150,13,'#e3ab90')+rect(40,25,185,150,13,paper);
    s+=path('M56 52h12l5-9 7 18 6-9h14','fill="none" stroke="'+hot+'" stroke-width="3.5"');
    s+=rect(160,47,48,7,3,'#efdfcf');
    for(let i=0;i<3;i++) s+=line([57,78+i*36],[208,78+i*36],'#e3ded4');
    [42,57,33,70,50,65,56].forEach((v,i)=>{
      s+=rect(58+i*22,150-v,10,v,3,hot)+rect(69+i*22,150-v/3,6,v/3,2,ink);
    });
    return '<g transform="rotate(-9 135 100)">'+s+'</g>';
  }
  function calendar() {
    let s=rect(45,34,188,148,11,'#a1aee3')+rect(40,26,188,148,11,paper);
    for(let x=60;x<220;x+=36) s+=rect(x,17,6,22,3,ink);
    for(let y=61;y<170;y+=31) s+=line([53,y],[214,y],'#c9cee4');
    for(let x=93;x<220;x+=40) s+=line([x,51],[x,160],'#c9cee4');
    s+=rect(55,68,73,21,4,'#5166da')+rect(137,96,75,23,4,'#5166da')+rect(97,128,74,21,4,'#acb7eb');
    s+=rect(107,81,73,24,4,hot)+line([116,93],[146,93],'#fff',3);
    return '<g transform="rotate(8 135 100)">'+s+'</g>';
  }
  function tree() {
    let g='';
    const a=[[130,40],[68,94],[194,94],[30,158],[106,158],[156,158],[232,158]];
    a.slice(1).forEach((p,i)=>g+=line(a[Math.floor(i/2)],p,i===0||i===3?hot:ink,3));
    a.forEach(([x,y],i)=>g+=at(x,y,token(['K','A','D','D','A','A','D'][i])));
    return at(0,11,g);
  }
  function room() {
    const p=[[24,108],[121,55],[238,114],[180,146],[145,127],[102,152]];
    const q=p.map(([x,y])=>[x,y-55]);
    let g=shape(p,'#7fb4aa');
    for(let i=0;i<2;i++) g+=shape([p[i],p[i+1],q[i+1],q[i]],i?'#fefdf5':'#b5dbd2');
    p.forEach((a,i)=>g+=line(a,q[i],ink,1.6));
    g+=shape(q,'none');
    p.concat(q).forEach(([x,y])=>g+=dot(x,y,4,hot));
    return at(0,22,g);
  }
  const cover = [weekly,calendar,tree,room].map(draw=>svg('0 0 265 200',draw()));
  return {board,cover,svg,rect,line,dot,path};
})();
