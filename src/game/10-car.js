/* ================= the sports car: fake 3D (sprite stacking), drivable in the garden =================
   A small voxel model, 10 slices of 18 x 36 game pixels (ground slice first, nose pointing down), made with the
   sprite-stacking method (github.com/danielwh2/sprite-stacking, MIT). At load it is baked into 32 headings: each one is
   plain pixel art (nearest sampling, one outline around the whole stack), so turning never smears a pixel.
   Tap the car: you walk over and get in. Drive with the arrow keys, or tap where to go. Tap the car or press space to get out;
   it rolls itself back to its spot. Friends see you drive (presence "cr"). */
const CAR_STRIP='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAAkCAYAAAAgqxBxAAAEBklEQVR4Xu2dT0hUQRzHR7FIkA4RsYcQkT0tHpYOYWZgoZJhtAhZtCQVGQRdhcjDYlAXr0GHgsJY6R9hIBkqJWTqKfYge0kkRGIP0iGEgiDj92TW96aZ92bemyezs78PeJn35rsz875v9vdm9vesITFx+c6+LRnpZ/d/1/idl8vvl9IZyf4U6pQ628oaD68ucz/u5pOWcnlidoGr9TydKusc/lDL1Vk/9bdcfrFQ9O0bop9YBlzWzBSRqWXNTBGZWpfO/I8WqZuL0n5gOZbx1cmJ1m6lPlE+LU0b2TftjVI1s8jUqiYUmVqXzljhYKgLP5De8IwxvSlW10pOk5sbE1x/ssdFN0cqmXbaVVwpcK9l0HGRoac+jjnt6jk5wG2fqYau47YWiR3WyOn6WeczC786fY3OIjIyJei4yJgN9fwbzXT4gaAlhJ2dAXdd1VDDTZS6iDraZuhk03Z8uThOyLFLK0otWRxPkmQT8Xyl54cJyd5bU9LJDzd6dEADCKMDQJtWvpkfByM71IIR6Z/qwLjr5t+8VK3+H6Bhmg708coRQu5m1L+CoQ7UpTc7Ej/GhRxvJ6cj91qHBlKZGGfoc73dkUfSrbG3Tj2q4tXRpYPES12UGNFdN9vXrxyysGT7+rX0VqcO9BEe7G4cDde0p19IRaxH24L69CWAmjvMOjQ8RLKbK2FWKODhz725Ahqvcs2hrhWrFQeiteigNWoWupLCrlWLym3GuJBDJ37b4UG460bZ8YtSF1HHakMD50dWlUeFV+f263VlnTB1kGhoCzniYma0VUq6a2jJ97wLj9o9x1Nz75yt4mLHGU/s/2JwnqtDd/Y2e5Oe46cXJhyd920Zj07DJF2L3/CcT2dsOP8Q2dbaJIQ0LCTKOu5yqi+ilLm1Ra5tHy1lOrYSEw8cHVG57Vg/QyPVhfEztGmIZky2fJ74/zJPVicIOiOziMptB2doxCrQ0IhVoKERq6iaGJquarCw5blBuZQvxExwhkaswvgZOmh9WZYwW+kssCUtm4oF54rSqyAtamhyTqrpo70dvulVOnRswnhD20rh63ctXdOlYwtoaAV4My6bCygD5PkVz6ZkTvVFl45NYAyNWIXVho4SN2OSbGWi7b0c7ry5MEmyPMImt7JE0aE/8BddXpmQA39CuntgkqwPkLBLk2Qh2VUVqINJsruLcSGHjgRXHRpIZWKcoXUnySLVBSbJ+gDJtkExtB+QIAtgDL17aHsopIRJkgV0JMkCbJJsV08jdzSDHuZmpnYSbiHZNKwpo9RF1DEu5NAJJslWH1W7U0jf8onYhfaQA1ANO0QvPIev6+N7HpdH/POf657RZ4+FDQsQe4jF0LLxdNC/o6AEvZIWjYxQ/gHUEc4GFRQ6jwAAAABJRU5ErkJggg==';
const CAR_N=10,CAR_W=18,CAR_L=36,CAR_SQ=.6,CAR_DIRS=32,CAR_PARK=14;   // parked: nose to the left, a little towards you
let carFrames=null;
function carBake(){
  const im=new Image();
  im.onload=()=>{
    const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);
    const D=x.getImageData(0,0,im.width,im.height).data,SW=im.width;
    if(SW!==CAR_N*CAR_W||im.height!==CAR_L)return;   // a strip of the wrong size would slice mid-frame
    const diag=Math.ceil(Math.hypot(CAR_W,CAR_L))+8,cw=diag+12,ch=Math.ceil(diag*CAR_SQ)+CAR_N-1+16,cx=cw>>1,by=ch-Math.ceil(diag*CAR_SQ/2)-6;
    const fr=[];
    for(let d=0;d<CAR_DIRS;d++){
      const a=d/CAR_DIRS*Math.PI*2-Math.PI/2,ca=Math.cos(a),sa=Math.sin(a);
      const body=new Uint8ClampedArray(cw*ch*4),sh=new Uint8ClampedArray(cw*ch*4);
      // ground shadow: the footprint of all slices, shifted down and right
      for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++){const dx=xx-(cx+2),dy=(yy-(by+3))/CAR_SQ;
        const sx=Math.round(dx*ca+dy*sa+(CAR_W-1)/2),sy=Math.round(-dx*sa+dy*ca+(CAR_L-1)/2);if(sx<0||sy<0||sx>=CAR_W||sy>=CAR_L)continue;
        for(let z=0;z<CAR_N;z++)if(D[(sy*SW+z*CAR_W+sx)*4+3]>0){sh[(yy*cw+xx)*4+3]=255;break;}}
      // the slices, bottom to top, each lifted one pixel
      for(let z=0;z<CAR_N;z++)for(let yy=0;yy<ch;yy++){const dy=(yy-(by-z))/CAR_SQ;
        for(let xx=0;xx<cw;xx++){const dx=xx-cx,sx=Math.round(dx*ca+dy*sa+(CAR_W-1)/2),sy=Math.round(-dx*sa+dy*ca+(CAR_L-1)/2);
          if(sx<0||sy<0||sx>=CAR_W||sy>=CAR_L)continue;const i=(sy*SW+z*CAR_W+sx)*4;if(D[i+3]===0)continue;
          const o=(yy*cw+xx)*4;body[o]=D[i];body[o+1]=D[i+1];body[o+2]=D[i+2];body[o+3]=255;}}
      // one outline around the finished stack
      const out=new Uint8ClampedArray(body);let x0=cw,x1=0,y0=ch,y1=0;
      for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++){const o=(yy*cw+xx)*4;if(body[o+3])continue;
        const n=(xx>0&&body[o-1])||(xx<cw-1&&body[o+7])||(yy>0&&body[o-cw*4+3])||(yy<ch-1&&body[o+cw*4+3]);
        if(n){out[o]=42;out[o+1]=36;out[o+2]=48;out[o+3]=255;}}
      for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++)if(out[(yy*cw+xx)*4+3]){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy;}
      const mk=px=>{const k=document.createElement('canvas');k.width=cw;k.height=ch;k.getContext('2d').putImageData(new ImageData(px,cw,ch),0,0);return k;};
      for(let i=0;i<sh.length;i+=4)if(sh[i+3]){sh[i]=30;sh[i+1]=58;sh[i+2]=30;}
      fr.push({cv:mk(out),sh:mk(sh),cx,by,box:[x0,y0,x1,y1]});
    }
    carFrames=fr;
  };
  im.src=CAR_STRIP;
}
carBake();
// screen direction of travel <-> ground heading of the model (the car is drawn with a camera pitch, the garden is not)
const carPhi=psi=>Math.atan2(Math.sin(psi)/CAR_SQ,Math.cos(psi));
const carDirOf=phi=>((Math.round(phi/(Math.PI*2)*CAR_DIRS)%CAR_DIRS)+CAR_DIRS)%CAR_DIRS;
function drawCarStack(x,y,dir,night){
  if(!carFrames){drawCar(Math.round(x)-24,Math.round(y),night);return;}   // still baking: the flat one
  const f=carFrames[dir],px=Math.round(x)-f.cx,py=Math.round(y)-f.by;
  X.globalAlpha=.25;X.drawImage(f.sh,px,py);X.globalAlpha=1;X.drawImage(f.cv,px,py);
  if(night){const a=dir/CAR_DIRS*Math.PI*2;X.globalAlpha=.14;disc(Math.round(x+Math.cos(a)*24),Math.round(y+Math.sin(a)*CAR_SQ*24)-2,7,'#fff3c8');X.globalAlpha=1;}
}
// the driver sits in the open cockpit: only head and shoulders show above the doors
function drawCarDriven(x,y,dir,look,t,night,blinkOn){
  drawCarStack(x,y,dir,night);
  const phi=dir/CAR_DIRS*Math.PI*2,psi=Math.atan2(CAR_SQ*Math.sin(phi),Math.cos(phi));
  const sx=Math.round(x-Math.cos(phi)*1),sy=Math.round(y-Math.sin(phi)*CAR_SQ*1)-5;   // a pixel behind the middle, on the seat
  const back=Math.sin(psi)<-.55;   // facing you, or from behind when driving away; never the side profile (Sisi, 2 Dec)
  g.save();g.beginPath();g.rect(sx-14,sy-40,28,40-1);g.clip();
  drawAvatar(g,sx,sy+10,look,{back,blink:blinkOn,shadow:false,t});
  g.restore();
}
let drive=null,pendDrive=false,carBusy=false;
function carDir(){return drive?carDirOf(drive.phi):CAR_PARK;}
function onCar(lx,ly){if(!hereOwns('car')||carBusy)return false;const [x,y]=DECO_AT.car;return Math.abs(lx-x)<20&&ly>y-16&&ly<y+5;}
function goCar(){if(drive||av.swim||av.jump||knock||fling||slide||passOf||tramp||wsSeat!==null||mySeat!==null)return;if(riding)dismount();
  const [x,y]=DECO_AT.car;pendDrive=true;av.run=false;av.target={x:x+2,y:y+9};}
function carEnter(){const [x,y]=DECO_AT.car;pendDrive=false;av.target=null;drive={x,y,phi:CAR_PARK/CAR_DIRS*Math.PI*2,v:0,tx:null,ty:null};lastPres='';
  try{Sfx.hop(.5);}catch(e){}for(let i=0;i<4;i++)spawn({kind:'puff',x:x+(Math.random()*20-10),y:y-1,vy:-4,life:.35});}
function carExit(){if(!drive)return;const D=drive;drive=null;lastPres='';av.kh=0;
  let ox=D.x,oy=D.y+9;if(blocked(ox,oy)||isWater(ox,oy))oy=D.y-9;if(blocked(ox,oy)||isWater(ox,oy)){ox=D.x;oy=D.y;}
  av.x=ox;av.y=oy;av.target=null;av.moving=false;
  for(let i=0;i<5;i++)spawn({kind:'puff',x:D.x+(Math.random()*20-10),y:D.y-1,vy:-4,life:.4});
  const [px,py]=DECO_AT.car;for(let i=0;i<5;i++)spawn({kind:'puff',x:px+(Math.random()*20-10),y:py-1,vy:-4,life:.4});
  try{Sfx.hop(.3);}catch(e){}}
function carSim(dt){
  carBusy=!!drive||(scene==='garden'&&livePeers().some(p=>p.cr));
  if(pendDrive&&!drive){const [x,y]=DECO_AT.car;if(!hereOwns('car')||scene!=='garden'||carBusy)pendDrive=false;else if(Math.hypot(av.x-(x+2),av.y-(y+9))<7)carEnter();else if(!av.target)pendDrive=false;}
  if(!drive)return false;
  if(scene!=='garden'||!hereOwns('car')){carExit();return false;}
  const D=drive;let ux=0,uy=0;
  if(keys.arrowleft||keys.a)ux-=1;if(keys.arrowright||keys.d)ux+=1;if(keys.arrowup||keys.w)uy-=1;if(keys.arrowdown||keys.s)uy+=1;
  if(ux||uy)D.tx=null;else if(D.tx!==null){ux=D.tx-D.x;uy=D.ty-D.y;if(Math.hypot(ux,uy)<6){D.tx=null;ux=uy=0;}}
  if(ux||uy){const want=Math.atan2(uy/CAR_SQ,ux);const da=((want-D.phi)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI,turn=3.4*dt;
    D.phi+=Math.max(-turn,Math.min(turn,da));const top=Math.abs(da)>1.6?30:95;D.v+=(top-D.v)*Math.min(1,dt*2.5);}
  else D.v*=Math.max(0,1-dt*5);
  const psi=Math.atan2(CAR_SQ*Math.sin(D.phi),Math.cos(D.phi)),c=Math.cos(psi),s=Math.sin(psi);
  const nx=D.x+c*D.v*dt,ny=D.y+s*D.v*dt,fx=nx+c*15,fy=ny+s*9;
  if(nx<-OX+14||nx>CW+OX-14||ny<150||ny>WORLD_H-8||blocked(nx,ny)||isWater(nx,ny)||blocked(fx,fy)||isWater(fx,fy)){
    if(D.v>40){try{Sfx.hop(.2);}catch(e){}for(let i=0;i<3;i++)spawn({kind:'puff',x:fx,y:fy-2,vy:-3,life:.3});}D.v=0;D.tx=null;}
  else{D.x=nx;D.y=ny;if(D.v>50&&Math.random()<dt*14)spawn({kind:'puff',x:D.x-c*16,y:D.y-s*9-1,vy:-2,life:.35});}
  av.x=D.x;av.y=D.y;av.moving=false;av.target=null;av.kh=0;av.dir=c<0?-1:1;
  return true;
}
addEventListener('keydown',e=>{if(!drive||document.activeElement&&document.activeElement.tagName==='INPUT')return;const k=e.key.toLowerCase();
  if(k===' '||k==='enter'||k==='e'){e.preventDefault();e.stopImmediatePropagation();carExit();}},true);
window.__carSpot=()=>window.__garden(DECO_AT.car[0],DECO_AT.car[1]-6);window.__drive=()=>drive?{x:Math.round(drive.x),y:Math.round(drive.y),v:Math.round(drive.v),dir:carDir()}:null;   // automated checks
