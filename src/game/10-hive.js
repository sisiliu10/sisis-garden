/* ================= Honey Maze: a bee gathers pollen in a hedge maze and dodges wasps =================
   Our own game and art (Sisi, 16 Dec 2026; the whole screen and more fun since 25 Dec 2026). Every round grows new mazes that
   fit the screen, mirrored left and right. Where the bee takes pollen the hedge beside it bursts into bloom, so a cleared garden is
   a flowering one. The big flowers give nectar: for a few seconds the wasps are dizzy, a touch sends them home. In every garden a
   little bee is lost; found, it flies along behind you, and when a wasp gets you, one of them startles instead of a heart
   going. Each garden looks different, the wasps get more and quicker. Uses the painting helpers of 10-bee.js. */
/* pixel numbers (3 x 5) */
const HV_DIG=['111101101101111','010110010010111','111001111100111','111001011001111','101101111001001','111100111001111',
  '111100111101111','111001010010010','111101111101111','111101111001111'];
function hvNum(s,x,y,k,c){let cx=x;for(const ch of String(s)){if(ch===':'){AR(cx,y+k,k,k,c);AR(cx,y+3*k,k,k,c);cx+=2*k;continue;}
  const d=HV_DIG[+ch];if(d)for(let q=0;q<15;q++)if(d[q]==='1')AR(cx+(q%3)*k,y+Math.floor(q/3)*k,k,k,c);cx+=4*k;}}
const hvNumW=(s,k)=>[...String(s)].reduce((w,ch)=>w+(ch===':'?2:4)*k,0)-k;
const hvKeys=()=>!matchMedia('(pointer:coarse)').matches;   // a computer shows arrows, a phone the hand
const HV_LATE=12,HV_EARLY=5;   // how many pixels after or before a corner a turn still counts
const HV_T=16;   // one step; paths are 22 wide, hedges 10, so two steps are always 32
const HV_KEY={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'u',w:'u',ArrowDown:'d',s:'d'};let hvHeld=[];   // direction keys that are down, the newest first
addEventListener('keyup',e=>{hvHeld=hvHeld.filter(k=>k!==HV_KEY[e.key]);});addEventListener('blur',()=>{hvHeld=[];});
const HV_DIR={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]},HV_WAYS=Object.values(HV_DIR);
const HV_LOOK=[   // hedge light, top, side, rim; path, its shade, tufts; the blossoms (numbers of BEE_FL)
  {h:['#8fd17c','#5c9a3c','#2f7a3a','#1f5a2e'],p:['#b8e0a8','#8fd17c','#8fd17c'],f:[0,2,4]},
  {h:['#84bc52','#4a7a32','#2f7a3a','#1f5a2e'],p:['#f6ead2','#d9c4a3','#d9c4a3'],f:[1,3,1]},
  {h:['#7dc46c','#3c8a3a','#1f5a2e','#10241a'],p:['#a8e0da','#9fc4ef','#9fc4ef'],f:[2,0,3]},
  {h:['#7dc46c','#3c8a3a','#1f5a2e','#10241a'],p:['#f7d3b5','#eab892','#eab892'],f:[3,0,2]},
  {h:['#3c8a3a','#1f5a2e','#10241a','#17132e'],p:['#7a90c2','#2f7590','#8fa0d6'],f:[4,2,4],night:1}];
const hvBloom=BEE_FL.map(F=>[1,2,3].map(s=>beeStrip(9,9,x=>{   /* a little blossom in three steps */
  if(s===1){beeR(x,3,3,3,3,F.p[2]);beeR(x,3,3,2,2,F.p[1]);return;}
  const d=s-1;[[0,-1],[1,0],[0,1],[-1,0]].forEach(([a,b])=>{beeR(x,3+a*d,3+b*d,3,3,F.p[2]);});[[0,-1],[-1,0],[1,0],[0,1]].forEach(([a,b])=>beeR(x,3+a*d,3+b*d,b>0?3:2,2,F.p[b>0||a>0?1:0]));
  beeR(x,3,3,3,3,F.h[1]);beeR(x,3,3,2,2,F.h[0]);})));
const hvDot=beeStrip(6,6,x=>{beeR(x,1,0,4,6,'#cf7652');beeR(x,0,1,6,4,'#cf7652');beeR(x,1,1,4,4,'#f2a03a');beeR(x,1,1,3,3,'#ffd23f');beeR(x,1,1,1,1,'#fffdf7');});
/* the wasps: red chases, orange cuts you off, lilac is shy, blue dawdles; last the dizzy one, pale with crosses for eyes */
const hvWasps=[['#d9483b','#f2a03a'],['#f2a03a','#ffd23f'],['#6a3aa0','#c9a6e8'],['#1f3fa8','#7fb2e8'],['#9f9ca2','#eef3f2']].map(([a,b],k)=>[0,1].map(w=>beeArt(23,21,x=>{
  beeDisc(x,14,12,4,a);beeDisc(x,14,11,3.4,b);beeR(x,10,9,2,7,BEE_INK);beeR(x,14,8,2,9,BEE_INK);beeR(x,18,11,2,3,b);beeR(x,20,12,1,1,BEE_INK);beeDisc(x,7,12,3,a);
  if(k===4){[[4,10],[6,10],[5,11],[4,12],[6,12]].forEach(q=>beeR(x,q[0],q[1],1,1,BEE_INK));}else{beeR(x,4,11,3,3,'#ffffff');beeR(x,4,12,2,2,BEE_INK);beeR(x,3,9,2,1,BEE_INK);beeR(x,5,10,2,1,BEE_INK);}
  beeDisc(x,13,w?6:4,2,'#cfd6da');beeDisc(x,16,w?7:5,2,'#ffffff');})));
/* the little lost bee */
const hvBaby=[0,1].map(w=>beeArt(15,15,x=>{beeDisc(x,7,9,3,'#f2a03a');beeDisc(x,7,8,3,'#ffd23f');beeR(x,5,6,2,6,BEE_INK);beeR(x,9,7,1,2,BEE_INK);beeR(x,10,10,1,1,'#e8506c');beeDisc(x,6,w?4:3,1.6,'#ffffff');}));
/* the wasps' nest: papery, in rings, with a hole at the front */
const hvNest=beeArt(26,24,x=>{[[4,6],[7,9],[10,11],[13,11],[16,10],[19,7]].forEach(([y,w],i)=>{beeR(x,13-w,y-2,w*2,4,i%2?'#dfa868':'#c99b5c');beeR(x,13-w,y-2,w*2,1,i%2?'#f2d16b':'#dfa868');});beeDisc(x,13,12,4,'#8a5a36');beeDisc(x,13,13,3,'#3b2a22');});
const hvHeart=[1,0].map(on=>beeArt(13,12,x=>{const c=on?['#e8506c','#f4a7b9']:['#4a3830','#4a3830'];beeR(x,2,2,3,1,c[0]);beeR(x,8,2,3,1,c[0]);beeR(x,1,3,11,3,c[0]);beeR(x,2,6,9,1,c[0]);beeR(x,3,7,7,1,c[0]);beeR(x,4,8,5,1,c[0]);beeR(x,5,9,3,1,c[0]);beeR(x,6,10,1,1,c[0]);beeR(x,3,3,2,2,c[1]);}));
/* the hand that shows how to steer: a finger draws the way, the bee follows */
const hvHand=beeArt(15,18,x=>{[[4,1,3,9],[7,6,2,6],[9,7,2,5],[11,8,2,5],[4,9,9,5],[2,9,2,4],[5,14,7,2]].forEach(q=>beeR(x,...q,'#fffdf7'));beeR(x,7,7,1,3,'#cfd6da');beeR(x,9,8,1,2,'#cfd6da');beeR(x,11,9,1,2,'#cfd6da');beeR(x,5,14,7,2,'#e8506c');});
const hvWord=pgEl('div','hvword');hvWord.setAttribute('aria-hidden','true');arcNum.after(hvWord);

/* ---------- a new maze: n x m rooms, the left half drawn by a wandering line and mirrored, then no dead ends ---------- */
function hvGrow(n,m){
  const C=n*2+1,R=m*2+1,g=new Uint8Array(C*R),cx=(n-1)/2,cy=Math.floor(m/2),nest=cy*n+cx,at=(c,r)=>r*C+c;
  const cut=(x,y,dx,dy)=>{const a=x*2+1+dx,b=y*2+1+dy;g[at(a,b)]=1;g[at(C-1-a,b)]=1;};
  const ways=(x,y)=>HV_WAYS.filter(([dx,dy])=>{const a=x+dx,b=y+dy;return a>=0&&a<n&&b>=0&&b<m&&b*n+a!==nest;}),open=(x,y)=>ways(x,y).filter(([dx,dy])=>g[at(x*2+1+dx,y*2+1+dy)]);
  const pick=L=>L[Math.floor(arcRnd()*L.length)];
  for(let y=0;y<m;y++)for(let x=0;x<n;x++)if(y*n+x!==nest)g[at(x*2+1,y*2+1)]=1;
  const seen=new Set([0]),st=[[0,0]];
  while(st.length){const [x,y]=st[st.length-1],L=ways(x,y).filter(([dx,dy])=>x+dx<=cx&&!seen.has((y+dy)*n+x+dx));if(!L.length){st.pop();continue;}const [dx,dy]=pick(L);cut(x,y,dx,dy);seen.add((y+dy)*n+x+dx);st.push([x+dx,y+dy]);}
  for(let y=0;y<m;y++)for(let x=0;x<=cx;x++){if(y*n+x===nest)continue;const o=open(x,y);if(o.length<2||(o.length===2&&arcRnd()<.16)){const L=ways(x,y).filter(w=>!o.includes(w)&&!g[at(x*2+1+w[0],y*2+1+w[1])]);if(L.length)cut(x,y,...pick(L));}}
  g[at(cx*2+1,cy*2+1)]=2;g[at(cx*2+1,cy*2)]=2;   // the nest and its way out: only for wasps
  return {g,n,m,C,R,nest:[cx*2+1,cy*2+1],door:[cx*2+1,cy*2-1]};
}
/* ---------- the garden as one picture: hedges with a lit top and a dark side, soft paths ---------- */
function hvPaint(M,L,W,H,ox,oy){
  const m=new Uint8Array(W*H).fill(1),half=i=>i%2?11:5,wall=(c,r)=>c<0||r<0||c>=M.C||r>=M.R||!M.g[r*M.C+c];
  const X=c=>ox+c*HV_T,Y=r=>oy+r*HV_T;
  for(let r=0;r<M.R;r++)for(let c=0;c<M.C;c++)if(!wall(c,r))for(let y=Y(r)-half(r);y<Y(r)+half(r);y++)m.fill(0,y*W+X(c)-half(c),y*W+X(c)+half(c));
  for(let r=0;r<M.R;r+=2)for(let c=0;c<M.C;c+=2)[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{   // round corners, outside and inside
    const x0=X(c)+(a<0?-5:4),y0=Y(r)+(b<0?-5:4),cut=(v,s)=>[[0,0],[1,0],[0,1],[2,0],[0,2]].forEach(([i,j])=>{m[(y0-s*b*j+(s<0?b:0))*W+x0-s*a*i+(s<0?a:0)]=v;});
    if(c+a<0||r+b<0||c+a>=M.C||r+b>=M.R)return;const u=wall(c,r+b),s=wall(c+a,r);if(!u&&!s)cut(0,1);else if(u&&s)cut(1,-1);});
  const at=(x,y)=>x<0||y<0||x>=W||y>=H?1:m[y*W+x];
  return beeStrip(W,H,x=>{
    beeR(x,0,0,W,H,L.p[0]);const rd=rng(M.C*31+M.R+L.f[0]);
    for(let r=0;r<M.R;r++)for(let c=0;c<M.C;c++){if(wall(c,r)||rd()>.3)continue;const a=X(c)-8+Math.floor(rd()*13),b=Y(r)-5+Math.floor(rd()*11);beeR(x,a,b,1,2,L.p[2]);beeR(x,a+2,b-1,1,3,L.p[2]);}
    for(let y=0;y<H;y++)for(let a=0;a<W;a++){let c=null;
      if(m[y*W+a]){const e=!at(a-1,y)||!at(a+1,y)||!at(a,y-1)||!at(a,y+1);
        c=e?L.h[3]:!at(a,y+2)||!at(a,y+3)||!at(a,y+4)?L.h[2]:!at(a,y-2)||!at(a-2,y)?L.h[0]:L.h[1];}
      else if(at(a,y-1)||at(a,y-2))c=L.p[1];
      if(c){x.fillStyle=c;x.fillRect(a,y,1,1);}}
    /* leaves: small tufts on the thin hedges, big soft clumps in the thick one around the maze */
    const free=(a,b,w,h)=>{for(let j=-3;j<h+4;j+=2)for(let i=-3;i<w+4;i++)if(!at(a+i,b+j))return false;return true;};
    for(let y=-4,i=0;y<H;y+=9,i++)for(let a=-6+(i%2)*9;a<W;a+=18){const q=a+Math.floor(rd()*5),e=y+Math.floor(rd()*3);if(rd()<.35||!free(q,e,11,6))continue;beeR(x,q+3,e,5,1,L.h[0]);beeR(x,q+1,e+1,2,1,L.h[0]);beeR(x,q+8,e+1,2,1,L.h[2]);beeR(x,q,e+2,1,2,L.h[0]);beeR(x,q+10,e+2,1,3,L.h[2]);}
    for(let r=0;r<M.R;r++)for(let c=0;c<M.C;c++)if(wall(c,r)&&c&&r&&c<M.C-1&&r<M.R-1&&rd()<.6)beeR(x,X(c)-2+(c%2?Math.floor(rd()*8)-4:0),Y(r)-2+(r%2?Math.floor(rd()*8)-4:0),3,1,L.h[0]);
    const [nx,ny]=M.nest;x.drawImage(hvNest,X(nx)-13,Y(ny)-13);
    beeR(x,X(nx)-11,Y(ny-1)-1,22,3,'#6b4430');for(let i=0;i<5;i++)beeR(x,X(nx)-10+i*5,Y(ny-1)-3,2,7,'#8a5a36');
  });
}

const HIVE={
  full:true,ownHud:true,quiet:true,minW:176,minH:224,W:195,H:422,sat:0,sab:0,hud(){},
  /* how many rooms fit; a garden you are in the middle of stays when the screen changes, if it still fits */
  size(W,H,sat,sab){this.fine();if(W===this.W&&H===this.H&&sat===this.sat&&this.M)return;Object.assign(this,{W,H,sat,sab:sab||0});if(!this.M)return;
    const [n,m]=this.rooms();if(arcState==='play'&&this.M.n<=n&&this.M.m<=m)this.paint();else{this.fresh();if(arcState==='play')this.intro();}},
  /* the picture keeps its big pixels, but whatever moves may stand between two of them, on whole screen pixels: the canvas holds
     F x F fine pixels per game pixel, F divides the enlargement. In whole game pixels the bee hopped 1, 2, 1, 1, 2 a frame. */
  fine(){const k=Math.max(1,Math.round(arcCv.getBoundingClientRect().width*(devicePixelRatio||1)/arcCv.width));let F=1;for(let f=2;f<=k;f++)if(k%f===0){F=f;break;}
    this.F=F;if(F>1){arcCv.width*=F;arcCv.height*=F;}arcX.setTransform(F,0,0,F,0,0);arcX.imageSmoothingEnabled=false;},
  snap(v){return Math.round(v*this.F)/this.F;},
  rooms(){let n=Math.min(11,Math.floor((this.W-6)/32));if(n%2===0)n--;return [Math.max(3,n),clamp(Math.floor((this.H-this.top()-this.sab-6)/32),4,12)];},
  top(){const px=arcCv.getBoundingClientRect().height/this.H||2;return this.sat+Math.ceil(56/px)+2;},   // the row with hearts, points and the ×
  paint(){const M=this.M,free=this.H-this.top()-this.sab-(M.m*32+10);this.ox=Math.floor((this.W-(M.C-1)*HV_T)/2);this.oy=this.top()+5+Math.max(0,Math.floor(free/2));
    this.pic=hvPaint(M,this.look,this.W,this.H,this.ox,this.oy);this.blooms.forEach(b=>{b.t=9;this.plant(b);});},
  reset(){this.lv=1;this.lives=3;this.t=0;this.kids=0;this.steered=false;this.fin=false;this.clock=this.clock||0;arcSeed=(Date.now()%9999)+1;hvWord.textContent='';this.fresh();if(arcState==='idle')this.front();},
  begin(){this.intro();},
  front(){const b=arcBest('hive');arcMsg.textContent=b?'Best '+b:'';arcGo.textContent='Fly';},
  intro(){this.pause=1.1;this.say('Garden '+this.lv);},
  say(t){hvWord.textContent=t;hvWord.classList.remove('pop');void hvWord.offsetWidth;hvWord.classList.add('pop');this.sayT=1.1;},
  fresh(){   // a new garden: new maze, all pollen, flowers in the corners, one lost little bee
    const [n,m]=this.rooms(),M=this.M=hvGrow(n,m);this.look=HV_LOOK[(this.lv-1)%HV_LOOK.length];this.blooms=[];this.taken=new Set();this.bits=[];this.nums=[];this.paint();
    this.dots=new Set();this.flw=new Set();M.g.forEach((k,i)=>{if(k===1)this.dots.add(i);});
    const y=m>6?3:1;[[1,y],[M.C-2,y],[1,M.R-1-y],[M.C-2,M.R-1-y]].forEach(([c,r])=>{this.flw.add(r*M.C+c);this.dots.delete(r*M.C+c);});
    this.dots.delete((M.R-2)*M.C+M.nest[0]);this.all=this.dots.size;this.jar=null;this.jarDone=false;this.done=0;
    const top=[...this.dots].filter(i=>i<M.C*(M.R*.45)&&(i%M.C)%2&&Math.floor(i/M.C)%2);this.lost=top[Math.floor(arcRnd()*top.length)];
    this.place();},
  place(){   // the bee at the bottom, the wasps in their nest, waiting their turn
    const M=this.M;this.bee={c:M.nest[0],r:M.R-2,dx:0,dy:0,p:0,want:null,wt:0,face:1,ox:0,oy:0};this.path=[];this.way=[];this.demo=this.tour();this.still=0;
    this.ws=[...Array(Math.min(4,1+this.lv))].map((_,i)=>({c:M.nest[0],r:M.nest[1],dx:0,dy:0,p:0,m:'wait',w:2.5+i*3.5,k:i,face:-1}));
    this.nectar=0;this.pause=.7;this.chain=0;this.hit=0;this.safe=0;this.stop=0;this.shake=0;this.beat=0;this.run=0;this.runT=0;},
  open(c,r,nest){const M=this.M;if(c<0||r<0||c>=M.C||r>=M.R)return false;const k=M.g[r*M.C+c];return k===1||(!!nest&&k===2);},
  /* moving on the grid: p is how far toward the next tile; at every tile centre a new choice */
  go(e,speed,dt,choose){
    if(!e.dx&&!e.dy){choose(e);if(!e.dx&&!e.dy)return;}
    e.p+=speed*dt;
    while(e.p>=HV_T){e.p-=HV_T;e.c+=e.dx;e.r+=e.dy;choose(e);if(!e.dx&&!e.dy){e.p=0;return;}}
  },
  px(e){return [this.ox+e.c*HV_T+e.dx*e.p,this.oy+e.r*HV_T+e.dy*e.p];},
  /* where the finger is, the bee flies: the way there is a list of tiles. A finger that slides on draws it longer, one that slides
     back takes it back; anywhere else is the shortest way from the bee */
  /* the shortest way to every tile; of several equally short ones the one with the fewest bends */
  dist(from){const M=this.M,D=new Map([[from,{k:from,o:null,t:0,b:null}]]);let now=[D.get(from)];
    while(now.length){const next=new Map();for(const s of now){const c=s.k%M.C,r=Math.floor(s.k/M.C);HV_WAYS.forEach((o,q)=>{const k=(r+o[1])*M.C+c+o[0];if(!this.open(c+o[0],r+o[1])||D.has(k))return;
        const t=s.t+(s.o&&s.o!==o?1:0),id=k*4+q,e=next.get(id);if(!e||t<e.t)next.set(id,{k,o,t,b:s});});}
      now=[...next.values()];now.forEach(s=>{const e=D.get(s.k);if(!e||s.t<e.t)D.set(s.k,s);});}
    return D;},
  trail(D,k){const L=[];for(let s=D.get(k);s&&s.b;s=s.b)L.unshift(s.k);return L;},   // from the start (left out) to k
  point(x,y,fresh){const b=this.bee,M=this.M;if(!b||this.done||this.hit>0)return;
    const end=this.way.length?this.way[this.way.length-1]:-1,far=k=>Math.hypot(x-this.ox-(k%M.C)*HV_T,y-this.oy-Math.floor(k/M.C)*HV_T);
    let t=-1,d=1e9;M.g.forEach((k,i)=>{if(k===1){const e=far(i);if(e<d){d=e;t=i;}}});if(t===end&&!fresh)return;
    if(end>=0&&!fresh){const i=this.way.indexOf(t);if(i>=0){this.way.length=i+1;return;}
      const L=this.trail(this.dist(end),t);if(L.length<=4){for(const k of L){const j=this.way.indexOf(k);if(j>=0)this.way.length=j+1;else this.way.push(k);}return;}
      if(far(end)-d<6)return;}   // a finger over a hedge does not flip to the other side
    this.steered=true;b.want=null;const here=b.r*M.C+b.c,A=this.trail(this.dist(here),t);
    if(b.p>0){const next=(b.r+b.dy)*M.C+b.c+b.dx,B=this.trail(this.dist(next),t);   // between two tiles: on, or back
      if(B.length*HV_T+HV_T-b.p<=A.length*HV_T+b.p){this.way=[next,...B];return;}
      b.c+=b.dx;b.r+=b.dy;b.dx=-b.dx;b.dy=-b.dy;b.p=HV_T-b.p;if(b.dx)b.face=b.dx;this.way=[here,...A];return;}
    this.way=A;},
  /* the way the hand shows at the start: a few tiles with one bend */
  tour(){const M=this.M,b=this.bee,from=b.r*M.C+b.c,D=this.dist(from);let best=[];for(const k of D.keys()){const L=this.trail(D,k);if(L.length<=6&&L.length>best.length&&k%M.C!==b.c&&Math.floor(k/M.C)!==b.r)best=L;}return best.length?best:this.trail(D,[...D.keys()].pop()).slice(0,6);},
  /* keys: a new direction. Turning back works at once; a swipe a moment too late still takes the corner just passed; one that comes
     too early waits for the next way in that direction */
  steer(d){const b=this.bee;if(!b||this.done||this.hit>0)return;this.steered=true;this.way=[];const [dx,dy]=HV_DIR[d],moving=b.dx||b.dy;
    if(moving&&dx===b.dx&&dy===b.dy){b.want=null;return;}
    if(b.p>0&&dx===-b.dx&&dy===-b.dy){b.c+=b.dx;b.r+=b.dy;b.dx=dx;b.dy=dy;b.p=HV_T-b.p;b.want=null;if(dx)b.face=dx;return;}
    if(b.p>0&&b.p<=HV_LATE&&this.open(b.c+dx,b.r+dy)){this.ease(()=>{b.dx=dx;b.dy=dy;b.p=0;});b.want=null;if(dx)b.face=dx;return;}
    b.want=d;b.wt=1.2;},
  /* the bee may jump a few pixels on its line: the picture follows softly, so corners are round */
  ease(fn){const b=this.bee,[x,y]=this.px(b);fn();const [u,v]=this.px(b);b.ox+=x-u;b.oy+=y-v;},
  add(n,x,y){if(n===1){arcScore++;arcNum.textContent=arcScore;}else{arcPoints(n);this.nums.push({x,y,n,t:.9});}},
  puff(x,y,C,n){BEE.puff.call(this,x,y,C,n);},
  /* the hedge beside a gathered grain opens a blossom, one per piece of hedge */
  sprout(c,r){const M=this.M,L=[[0,-1],[-1,0],[1,0],[0,1]].map(([a,b])=>[c+a,r+b]).filter(([a,b])=>!M.g[b*M.C+a]&&!this.taken.has(b*M.C+a));if(!L.length)return;
    const [a,b]=L[Math.floor(arcRnd()*L.length)];this.taken.add(b*M.C+a);const wide=a%2,tall=b%2,j=n=>Math.floor(arcRnd()*n);
    this.blooms.push({a,b,dx:wide?j(13)-6:0,dy:tall?j(13)-6:0,k:this.look.f[j(3)],t:0});},
  plant(q){const x=this.pic.getContext('2d');x.drawImage(hvBloom[q.k][2],this.ox+q.a*HV_T+q.dx-5,this.oy+q.b*HV_T+q.dy-6);q.in=true;},
  beeChoose(b){
    const M=this.M,k=b.r*M.C+b.c,[x,y]=[this.ox+b.c*HV_T,this.oy+b.r*HV_T];
    if(this.dots.delete(k)){this.add(1);this.sprout(b.c,b.r);this.run=this.runT>0?this.run+1:0;this.runT=.6;const s=Math.min(14,Math.floor(this.run/2)),f=392*2**((12*Math.floor(s/5)+[0,2,4,7,9][s%5])/12);try{crTone(f,f*1.02,.06,.02,'triangle');}catch(e){}
      if(!this.jarDone&&this.dots.size<this.all*.55){this.jarDone=true;const L=[...M.g.keys()].filter(i=>M.g[i]===1&&!this.dots.has(i)&&!this.flw.has(i)&&Math.abs(i%M.C-b.c)+Math.abs(Math.floor(i/M.C)-b.r)>4);if(L.length)this.jar={i:L[Math.floor(arcRnd()*L.length)],t:9};}}
    if(this.flw.delete(k)){this.add(5,x,y);this.nectar=Math.max(3,7-this.lv*.5);this.chain=0;this.puff(x,y,['#ffd23f','#ff5fa8','#fffdf7'],14);this.shake=.12;buzzLive('drop');try{Sfx.harvest(4);}catch(e){}
      this.ws.forEach(w=>{if(w.m==='out'){w.dz=1;if(w.p>0){w.c+=w.dx;w.r+=w.dy;w.p=HV_T-w.p;w.dx=-w.dx;w.dy=-w.dy;}}});}
    if(this.lost===k){this.lost=-1;this.kids=Math.min(5,this.kids+1);this.add(5,x,y);this.puff(x,y,['#f4a7b9','#ffd23f'],10);buzzLive('double');try{Sfx.join();}catch(e){}}
    if(this.jar&&this.jar.i===k){this.jar=null;this.add(15,x,y);this.puff(x,y,['#ffd23f','#f2a03a','#fffdf7'],14);buzzLive('drop');try{Sfx.coin(true);}catch(e){}}
    if(this.way.length){if(this.way[0]===k)this.way.shift();
      if(this.way.length){const t=this.way[0];b.dx=t%M.C-b.c;b.dy=Math.floor(t/M.C)-b.r;if(b.dx)b.face=b.dx;}else b.dx=b.dy=0;return;}
    for(const d of b.want?[b.want,...hvHeld]:hvHeld){const [dx,dy]=HV_DIR[d];if(d!==b.want&&dx===-b.dx&&dy===-b.dy)continue;   // a held key counts at every corner
      if(this.open(b.c+dx,b.r+dy)){b.dx=dx;b.dy=dy;if(d===b.want)b.want=null;if(dx)b.face=dx;return;}}
    if(!hvHeld.length&&b.c%2&&b.r%2){b.dx=b.dy=0;return;}   // no key down: it stops at the next crossing
    if(!this.open(b.c+b.dx,b.r+b.dy)){   // round a bend it flies on its own, at a fork it waits for you
      const L=b.dx||b.dy?HV_WAYS.filter(([dx,dy])=>this.open(b.c+dx,b.r+dy)&&!(dx===-b.dx&&dy===-b.dy)):[];
      if(L.length===1){[b.dx,b.dy]=L[0];if(b.dx)b.face=b.dx;}else b.dx=b.dy=0;}
  },
  waspTarget(w){
    const M=this.M,b=this.bee;if(w.m==='home')return M.nest;if(w.m==='leave')return M.door;
    const corner=[[M.C-2,1],[1,1],[M.C-2,M.R-2],[1,M.R-2]][w.k];if(this.beat%20<Math.max(4,11-this.lv*2))return corner;   // now and then they all let go of you
    if(w.k===1)return [b.c+b.dx*4,b.r+b.dy*4];   // one cuts you off
    if(w.k>1&&Math.abs(w.c-b.c)+Math.abs(w.r-b.r)<6)return corner;   // shy ones turn round before they reach you
    return [b.c,b.r];
  },
  waspChoose(w){
    const M=this.M;if(w.m==='home'&&w.c===M.nest[0]&&w.r===M.nest[1]){w.m='wait';w.w=1.6;w.dz=0;w.dx=w.dy=0;return;}
    if(w.m==='leave'&&w.r<=M.door[1])w.m='out';
    const nest=w.m!=='out',tg=this.waspTarget(w),opts=HV_WAYS.filter(([dx,dy])=>this.open(w.c+dx,w.r+dy,nest)&&!(dx===-w.dx&&dy===-w.dy&&(w.dx||w.dy)));
    const take=o=>{w.dx=o[0];w.dy=o[1];if(w.dx)w.face=w.dx;};
    if(!opts.length){take([-w.dx,-w.dy]);return;}
    if(w.m==='home'){take(this.homeWay(w));return;}
    if(w.m==='out'&&(w.dz||arcRnd()<(w.k===3?.45:.16))){take(opts[Math.floor(arcRnd()*opts.length)]);return;}   // dizzy: wherever; and nobody is perfect
    take(opts.reduce((a,o)=>{const d=Math.hypot(w.c+o[0]-tg[0],w.r+o[1]-tg[1]);return !a||d<a.d?{0:o[0],1:o[1],d}:a;},null));
  },
  homeWay(w){   // the shortest way back to the nest
    const M=this.M,D=new Int16Array(M.C*M.R).fill(-1),Q=[M.nest];D[M.nest[1]*M.C+M.nest[0]]=0;
    for(let i=0;i<Q.length;i++){const [c,r]=Q[i];for(const [dx,dy] of HV_WAYS){const a=c+dx,b=r+dy;if(this.open(a,b,true)&&D[b*M.C+a]<0){D[b*M.C+a]=D[r*M.C+c]+1;Q.push([a,b]);}}}
    return HV_WAYS.filter(([dx,dy])=>this.open(w.c+dx,w.r+dy,true)).sort((a,b)=>D[(w.r+a[1])*M.C+w.c+a[0]]-D[(w.r+b[1])*M.C+w.c+b[0]])[0];},
  sting(bx,by){
    this.shake=.25;buzzLive('double');
    if(this.kids){this.kids--;this.safe=2.2;this.puff(bx,by,['#f4a7b9','#ffd23f','#fffdf7'],14);try{Sfx.hop();}catch(e){}return;}   // a little bee startles instead
    this.lives--;this.hit=1.2;this.puff(bx,by,['#ffd23f','#fffdf7'],10);try{Sfx.err();}catch(e){}},
  step(dt){
    this.t+=dt;this.shake=Math.max(0,this.shake-dt);if(this.sayT>0){this.sayT-=dt;if(this.sayT<=0)hvWord.textContent='';}
    this.bits.forEach(b=>{b.t-=dt;b.vy+=90*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;});this.bits=this.bits.filter(b=>b.t>0);
    this.nums.forEach(q=>{q.t-=dt;q.y-=16*dt;});this.nums=this.nums.filter(q=>q.t>0);
    this.blooms.forEach(q=>{if(!q.in){q.t+=dt*8;if(q.t>=3)this.plant(q);}});
    if(this.done>0){   // the whole garden in bloom: petals everywhere, then the next one
      this.done-=dt;this.partyT=(this.partyT||0)-dt;if(this.partyT<=0&&this.blooms.length){this.partyT=.05;const q=this.blooms[Math.floor(arcRnd()*this.blooms.length)];this.puff(this.ox+q.a*HV_T,this.oy+q.b*HV_T,BEE_FL[q.k].p.slice(0,2),5);}
      if(this.done<=0){this.lv++;this.fresh();this.intro();}return true;}
    if(this.hit>0){this.hit-=dt;if(this.hit<=0){if(this.lives<=0)return false;this.place();}return true;}
    if(this.pause>0){this.pause-=dt;return true;}
    if(this.stop>0){this.stop-=dt;return true;}
    const b=this.bee,rush=this.nectar>0;this.beat+=dt;this.safe=Math.max(0,this.safe-dt);this.runT-=dt;if(b.wt>0&&(b.wt-=dt)<=0)b.want=null;
    if(rush){this.nectar-=dt;if(this.nectar<=0)this.ws.forEach(w=>w.dz=0);}
    if(this.jar&&(this.jar.t-=dt)<=0)this.jar=null;
    const [ax,ay]=this.px(b);const speed=rush?105:90;
    {const w=b.want&&HV_DIR[b.want],q=HV_T-b.p;if(w&&q<=HV_EARLY&&b.p>0&&w[0]*b.dx+w[1]*b.dy===0&&this.open(b.c+b.dx+w[0],b.r+b.dy+w[1]))this.ease(()=>{b.p=HV_T;this.go(b,0,0,e=>this.beeChoose(e));});}   // into the corner a touch early
    this.still=b.dx||b.dy?0:this.still+dt;
    this.go(b,speed,dt,e=>this.beeChoose(e));{const f=Math.exp(-dt*16);b.ox*=f;b.oy*=f;if(Math.abs(b.ox)+Math.abs(b.oy)<.2)b.ox=b.oy=0;}const [bx,by]=this.px(b);
    if(ax!==bx||ay!==by){this.path.unshift([bx+b.ox,by+b.oy,Math.abs(ax-bx)+Math.abs(ay-by)]);if(this.path.length>240)this.path.pop();
      if(rush&&Math.floor(this.t*20)!==Math.floor((this.t-dt)*20))this.bits.push({x:bx-b.dx*7+arcRnd()*6-3,y:by-b.dy*7+arcRnd()*6-3,vx:0,vy:-20,t:.45,c:arcRnd()<.5?'#ffd23f':'#f2a03a'});}
    const sp=Math.min(80,37+this.lv*7);
    for(const w of this.ws){
      if(w.m==='wait'){if(this.steered)w.w-=dt;if(w.w<=0){w.m='leave';w.dx=w.dy=w.p=0;}continue;}
      this.go(w,w.m==='home'?170:w.dz?36:w.k===3?sp*.85:sp,dt,e=>this.waspChoose(e));
      if(w.m!=='out')continue;const [wx,wy]=this.px(w);
      if(Math.abs(bx-wx)<10&&Math.abs(by-wy)<10){
        if(w.dz){w.dz=0;w.m='home';this.chain++;this.add(10*this.chain,wx,wy-6);this.stop=.09;this.shake=.14;this.puff(wx,wy,['#fffdf7','#ffd23f'],12);buzzLive('drop');try{Sfx.harvest(Math.min(6,this.chain*2));}catch(e){}}
        else if(!this.safe){this.sting(bx,by);return true;}
      }
    }
    if(!this.dots.size){this.done=1.5;this.add(20+this.kids*10,bx,by-10);this.say('In bloom!');buzzLive('win');try{Sfx.yay();}catch(e){}}
    return true;
  },
  /* steering: a tap or a resting finger says where to, arrows and WASD fly as long as they are down. arcXY counts fine pixels */
  tap(x,y){if(x===undefined)return;this.fin=true;this.point(x/this.F,y/this.F,true);},
  move(x,y){if(arcHold)this.point(x/this.F,y/this.F,!this.fin);this.fin=arcHold;},
  up(){this.fin=false;},
  key(e){const d=HV_KEY[e.key];if(!d)return false;if(!e.repeat){hvHeld=[d,...hvHeld.filter(k=>k!==d)];this.steer(d);}return true;},
  flip(s,x,y,left,ax){const g=arcX;if(!left){g.drawImage(s,x-ax,y);return;}g.save();g.translate(x+ax+1,y);g.scale(-1,1);g.drawImage(s,0,0);g.restore();},
  /* where the little bees fly: on your own path, a bit behind each other */
  behind(i){let d=(i+1)*13;for(const p of this.path){d-=p[2];if(d<=0)return p;}return null;},
  /* before the round: the bee leads three little ones in a slow eight over the garden */
  dance(T){const at=t=>[this.W/2+Math.sin(t)*Math.min(60,this.W*.3),this.H*.52+Math.sin(t*2)*Math.min(38,this.H*.1)],a=T*1.1;
    this.flw.forEach(i=>Math.floor(i/this.M.C)*HV_T>this.H*.4&&arcX.drawImage(beeHeads[this.look.f[1]][4],this.ox+(i%this.M.C)*HV_T-13,this.oy+Math.floor(i/this.M.C)*HV_T-13));
    for(let i=3;i>=0;i--){const t=a-(i?.12+i*.26:0),[x,y]=at(t),left=Math.cos(t)<0;if(i)this.flip(hvBaby[Math.floor(T*14+i)%2],Math.round(x),Math.round(y)-8,left,7);else{const u=Math.cos(t*2);this.flip(beeSprite[u>.5?2:u<-.5?0:1][[0,1,2,1][Math.floor(T*22)%4]],Math.round(x),Math.round(y)-15,left,13);}}},
  /* the way ahead, with a ring where it ends */
  line(x,y,L){const M=this.M,at=k=>[this.ox+(k%M.C)*HV_T,this.oy+Math.floor(k/M.C)*HV_T],P=[[this.snap(x),this.snap(y)],...L.map(at)],[ex,ey]=P[P.length-1];
    [[3,this.look.h[2]],[2,'#fffdf7']].forEach(([w,c])=>{for(let i=1;i<P.length;i++){const [a,b]=P[i-1],[u,v]=P[i];beeR(arcX,Math.min(a,u)-w,Math.min(b,v)-w,Math.abs(a-u)+w*2,Math.abs(b-v)+w*2,c);}});
    beeDisc(arcX,ex,ey,7,this.look.h[2]);beeDisc(arcX,ex,ey,6,'#fffdf7');beeDisc(arcX,ex,ey,3,'#ff5fa8');},
  /* the hand draws a short way and lifts off, again and again */
  show(T){const M=this.M,b=this.bee,L=this.demo;if(!L.length)return;const c=b.r*M.C+b.c;if(this.still>5&&this.steered&&this.showAt!==c){this.demo=this.tour();this.showAt=c;return;}
    const u=(T%2.6)/1.5,n=Math.min(L.length,u*L.length),i=Math.floor(n),P=[c,...L].map(k=>[this.ox+(k%M.C)*HV_T,this.oy+Math.floor(k/M.C)*HV_T]),q=P[i],z=P[Math.min(P.length-1,i+1)],f=n-i,x=q[0]+(z[0]-q[0])*f,y=q[1]+(z[1]-q[1])*f;
    if(i)this.line(P[0][0],P[0][1],L.slice(0,i));arcX.drawImage(hvHand,this.snap(x)-6,this.snap(y)-1+(u>1.3?3:0));},
  /* night gardens: fireflies */
  glow(T){if(!this.look.night)return;for(let i=0;i<14;i++){if(Math.sin(T*1.3+i*2.7)<-.2)continue;beeR(arcX,this.W*((i*.37+.1)%1)+Math.sin(T*.5+i)*9,this.H*((i*.61+.2)%1)+Math.cos(T*.4+i*2)*7,2,2,i%3?'#ffd23f':'#b8e0a8');}},
  draw(){
    const g=arcX,now=performance.now()/1000;this.clock+=clamp(now-(this.last||now),0,.05);this.last=now;if(!this.M)return;
    const T=this.clock,M=this.M,at=i=>[this.ox+(i%M.C)*HV_T,this.oy+Math.floor(i/M.C)*HV_T],b=this.bee,[x0,y0]=this.px(b),bx=this.snap(x0+b.ox),by=this.snap(y0+b.oy),play=arcState==='play';
    g.save();if(this.shake>0)g.translate(Math.round(Math.sin(this.shake*70)*2),0);
    g.drawImage(this.pic,0,0);
    this.blooms.forEach(q=>{if(!q.in)g.drawImage(hvBloom[q.k][Math.min(2,Math.floor(q.t))],this.ox+q.a*HV_T+q.dx-5,this.oy+q.b*HV_T+q.dy-6);});
    if(arcState==='idle'){this.dance(T);g.restore();return;}
    if(play&&!this.done&&this.way.length)this.line(x0,y0,this.way);
    this.dots.forEach(i=>{const [x,y]=at(i);g.drawImage(hvDot,x-3,y-3);});
    this.flw.forEach(i=>{const [x,y]=at(i);g.drawImage(beeHeads[this.look.f[1]][3+Math.floor(T*2.5+i)%2],x-13,y-13);});
    if(this.jar&&(this.jar.t>2||Math.floor(T*8)%2)){const [x,y]=at(this.jar.i);g.drawImage(beeJar[10],x-10,y-13-Math.round(Math.abs(Math.sin(T*4))*2));}
    if(this.lost>=0){const [x,y]=at(this.lost);g.drawImage(hvBaby[Math.floor(T*14)%2],x-7,y-9+Math.round(Math.sin(T*3)*2));}
    for(let i=this.kids-1;i>=0;i--){const p=this.behind(i),x=p?p[0]:bx,y=p?p[1]:by;if(p)this.flip(hvBaby[Math.floor(T*14+i)%2],this.snap(x),this.snap(y-8+Math.sin(T*6+i)),b.face<0,7);}
    this.ws.forEach(w=>{if(w.m==='wait'&&w.w>2.2)return;const [x,y]=this.px(w),fr=Math.floor(T*18+w.k)%2,dz=w.dz&&w.m==='out',X=this.snap(x),Y=this.snap(y);
      if(w.m==='home'){if(Math.floor(T*14)%2)this.flip(hvWasps[4][fr],X,Y-11,w.face>0,11);return;}
      const pale=dz&&!(this.nectar<1.8&&Math.floor(T*7)%2);this.flip(hvWasps[pale?4:w.k][fr],X,Y-11+Math.round(Math.sin(T*5+w.k)),w.face>0,11);
      if(dz)for(let i=0;i<2;i++){const a=T*6+i*3.1;beeR(g,X+Math.cos(a)*8,Y-11+Math.sin(a)*2,2,2,'#ffd23f');}});
    this.bits.forEach(q=>beeR(g,q.x,q.y,q.t>.25?2:1,q.t>.25?2:1,q.c));
    const hurt=this.hit>0,wing=hurt?3:[0,1,2,1][Math.floor(T*22)%4],tilt=hurt?2:b.dy<0?-1:b.dy>0?1:0,bob=b.dx||b.dy?0:Math.round(Math.sin(T*3)*1.5);
    if(!(this.safe>0&&Math.floor(T*12)%2))this.flip(beeSprite[tilt+1][wing],bx,by-15+bob,b.face<0,13);
    if(play&&!hurt&&!this.done&&hvKeys()&&!this.steered){const k=Math.floor(T*2.5)%2*2;HV_WAYS.forEach(([dx,dy])=>{if(!this.open(b.c+dx,b.r+dy))return;const x=bx+dx*(20+k),y=by+dy*(20+k);   // first steps: arrows where the ways are
      [[BEE_INK,1],['#fffdf7',0]].forEach(([c,o])=>{for(let i=0;i<4;i++){const l=i*2+1+o*2,z=2-i;if(dx)beeR(g,x+dx*z-o,y-(l-1)/2,1+o*2,l,c);else beeR(g,x-(l-1)/2,y+dy*z-o,l,1+o*2,c);}});});}
    if(play&&!hurt&&!this.done&&!hvKeys()&&(!this.steered||this.still>5))this.show(T);
    this.nums.forEach(q=>{const s=String(q.n),x=Math.round(q.x-hvNumW(s,2)/2),y=Math.round(q.y)-10;for(const [a,b2] of [[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,1],[1,-1],[-1,-1]])hvNum(s,x+a,y+b2,2,BEE_INK);hvNum(s,x,y,2,'#ffd23f');});
    this.glow(T);g.restore();
    const hy=Math.round(this.sat+30/(arcCv.getBoundingClientRect().height/this.H||2))-6;if(play)for(let i=0;i<3;i++)g.drawImage(hvHeart[i<this.lives?0:1],6+i*14,hy);
  },
};

/* ---------- into the list of games ---------- */
ARC.hive={n:'Honey Maze',s:'Gather pollen, dodge wasps'};
ARC_GAMES.hive=HIVE;
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'hive',n:'Honey Maze',s:'Gather pollen',open:()=>openArcade('hive'),live:()=>arcLiveLabel('hive'),rec:1});

// automated checks
window.__hive=()=>({open:arcK==='hive',st:arcState,score:arcScore,lv:HIVE.lv,lives:HIVE.lives,kids:HIVE.kids,dots:HIVE.dots?HIVE.dots.size:0,all:HIVE.all,bee:HIVE.bee?[HIVE.bee.c,HIVE.bee.r]:null,nectar:HIVE.nectar>0,dizzy:(HIVE.ws||[]).filter(w=>w.dz).length,blooms:(HIVE.blooms||[]).length,rooms:HIVE.M?[HIVE.M.n,HIVE.M.m]:null,
  ways:HIVE.M?Object.keys(HV_DIR).filter(k=>HIVE.open(HIVE.bee.c+HV_DIR[k][0],HIVE.bee.r+HV_DIR[k][1])):[]});
/* a hand for the tests: next to the bee stands a wasp / a flower / the little bee, or only the last pollen is left */
window.__hiveG=()=>HIVE;
window.__hiveDo=k=>{if(k==='open'){openArcade('hive');return;}const b=HIVE.bee,i=(b.r+b.dy)*HIVE.M.C+b.c+b.dx;if(k==='flower')HIVE.flw.add(i);if(k==='baby')HIVE.lost=i;if(k==='last')HIVE.dots=new Set([i]);if(k==='wasp')Object.assign(HIVE.ws[0],{m:'out',c:b.c+b.dx,r:b.r+b.dy,dx:0,dy:0,p:0});if(k==='look'){HIVE.lv++;HIVE.fresh();}};
