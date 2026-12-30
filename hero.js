// Particles assemble into a shield, hold, then drift apart.
function startHero(hero, still=false) {
  const canvas=hero.querySelector('canvas'), c=canvas.getContext('2d');
  const tau=2*Math.PI, sin=Math.sin, cos=Math.cos;
  let w,h,r,dpr,elapsed=(still||reduced.matches)?5250:1050,previous=0,frame,visible=false,paused=reduced.matches;
  const sky=document.createElement('canvas');
  const stars=Array.from({length:230},(_,i)=>[i*.75487766%1,i*.56984029%1,.45+(i%7)/9]);
  // Sample one half of the crest, from its crown to the lower tip.
  const curves=[
    [0,-1,.28,-.81,.58,-.74,.89,-.69],
    [.89,-.69,.89,-.26,.9,.15,.7,.43],
    [.7,.43,.54,.68,.26,.88,0,1]
  ];
  function rim(u){
    const i=Math.floor(u*3),v=u*3-i,a=1-v;
    const p=curves[i];
    return [0,1].map(k=>a*a*a*p[k]+3*a*a*v*p[k+2]+3*a*v*v*p[k+4]+v*v*v*p[k+6]);
  }
  
  // Stable trajectories keep the field continuous between cycles and on resize.
  let seed=179;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // Each point travels along its own stream on the same side of the shield.
  const particles=Array.from({length:4800},(_,i)=>{
    const side=i%2?1:-1,edge=i<2400;
    const u=edge ? ((i>>1)+.5)/1200 : random();
    const [x,y]=rim(u);
    const band=i%6;
    const radius=edge ? (band<2?.94:1)+(random()-.5)*(.009+.05*random()**4) : Math.sqrt(random())*.965;
    const phase=random()*tau, distance=random();
    return {x:x*side*radius,y:y*radius,side,u,edge,phase,distance,
      drift:edge ? 0 : Math.min(.039,(1-radius)*.32)*(.57+.43*distance),
      spread:(random()-.5)*(.24+.57*distance),
      delay:random()*.42+u*.85,
      duration:3.15+.42*distance+.15*cos(phase),
      release:6.68+(1-u)*1.04+.39*random(),
      size:.72+random()**4*1.54};
  });
  // A pre-rendered radial falloff gives the moving highlights a soft fringe.
  const bloom=document.createElement('canvas');
  bloom.width=bloom.height=128;
  const brush=bloom.getContext('2d');
  const falloff=brush.createRadialGradient(64,64,0,64,64,64);
  for(const [v,color] of [[0,'#eaffff'],[.07,'#8fffffd4'],[.24,'#37deff52'],[.6,'#157bfe16'],[1,'#005eff00']])
    falloff.addColorStop(v,color);
  brush.fillStyle=falloff;brush.fillRect(0,0,128,128);
  function glow(x,y,radius,alpha){
    c.globalAlpha=alpha;
    c.drawImage(bloom,x-radius,y-radius,2*radius,2*radius);
  }
  const envelope=clock=>smoothFlow((clock-2.65)/1.95)*(1-smoothFlow((clock-7.04)/1.74));
  // Warp a staggered triangular lattice around the rim. Leave the center open.
  const weave=Array.from({length:10},(_,j)=>
    Array.from({length:61},(_,i)=>{
      const u=Math.min(.999999,(i+(i<60 && i>0 ? (j%2)*.5 : 0))/60);
      const [x,y]=rim(u);
      return {x,y,u};
    }));
  function illuminate(t,rx,ry,formed){
    c.save();
    c.scale(rx,ry);
    c.lineWidth=.72/rx;
    c.lineJoin='round';
    c.strokeStyle='#62cfff';
    const rows=weave.map((row,j)=>row.map(({x,y,u})=>{
      const f=j/9;
      const wave=sin(18*u-t*2.2+f*4)*sin(u*Math.PI);
      const k=.927-f*(.415+.065*wave);
      return [x*k,y*k];
    }));

    for(const side of [-1,1]){
      c.save();c.scale(side,1);
      for(let j=0;j<rows.length-1;j++){
        const row=rows[j],next=rows[j+1];
        c.beginPath();
        for(let i=0;i<60;i++){
          c.moveTo(...row[i]);c.lineTo(...row[i+1]);
          c.lineTo(...next[i+j%2]);c.lineTo(...row[i]);
        }
        c.globalAlpha=formed*.155*(1-j/9)**1.7;c.stroke();
        c.fillStyle='#a8fffc';
        for(let i=1;i<60;i++){
          const [x,y]=row[i];
          const size=1.15/rx;
          c.globalAlpha=formed*.24*(1-j/9);
          c.fillRect(x-size/2,y-size/2,size,size);
        }
      }
      c.restore();
    }
    c.restore();
  }
  // One continuous surface with a broad, low-contrast reflection.
  function surface(t,rx,ry,formed){
    c.save();
    const path=new Path2D();
    path.moveTo(0,-ry);
    for(const [, ,a,b,d,e,x,y] of curves)
      path.bezierCurveTo(a*rx,b*ry,d*rx,e*ry,x*rx,y*ry);
    for(let i=curves.length-1;i>=0;i--){
      const [x,y,a,b,d,e]=curves[i];
      path.bezierCurveTo(-d*rx,e*ry,-a*rx,b*ry,-x*rx,y*ry);
    }
    path.closePath();
    const shift=sin((t-5.8)*.32)*rx*.28;
    const tint=c.createLinearGradient(shift-rx,-ry*.54,shift+rx,ry*.54);
    tint.addColorStop(0,'#499bff');
    tint.addColorStop(.27,'#93f6ff');
    tint.addColorStop(.53,'#348bde');
    tint.addColorStop(.78,'#58e5df');
    tint.addColorStop(1,'#516ddb');
    c.strokeStyle=c.fillStyle=tint;
    c.globalAlpha=formed*.095;c.fill(path);
    c.lineJoin='round';
    for(const [width,alpha] of [[22,.016],[5,.052],[1.2,.86]]){
      c.globalAlpha=formed*alpha;c.lineWidth=width;c.stroke(path);
    }
    c.clip(path);
    // A narrow glass bevel follows the same path as the particles.
    c.save();
    c.scale(.94,.94);
    c.lineWidth=1;
    c.globalAlpha=formed*.45;
    c.stroke(path);
    c.restore();
    const gleam=c.createLinearGradient(-rx,-ry,rx,ry);
    gleam.addColorStop(0,'#98efff45');
    gleam.addColorStop(.45,'#5f9cf500');
    gleam.addColorStop(.78,'#287aff20');
    gleam.addColorStop(1,'#65fbff38');
    c.fillStyle=gleam;c.globalAlpha=formed;
    c.fillRect(-rx,-ry,rx*2,ry*2);
    const depth=c.createRadialGradient(0,0,rx*.32,0,0,ry);
    depth.addColorStop(0,'#05173500');
    depth.addColorStop(.65,'#1858b814');
    depth.addColorStop(1,'#29bfc744');
    c.fillStyle=depth;c.globalAlpha=formed;
    c.fillRect(-rx,-ry,rx*2,ry*2);
    c.restore();
  }
  // A quintic blend joins the moving stream to the fixed rim without
  // changing speed or acceleration abruptly at either end.
  function smoothFlow(v){
    if(v<=0)return 0;
    if(v>=1)return 1;
    return v*v*v*(10+v*(6*v-15));
  }
  function position(p,t,rx,ry,out){
    const clock=(t+12)%12;
    const arrival=smoothFlow((clock-p.delay)/p.duration);
    const departure=smoothFlow((clock-p.release)/Math.min(p.duration+.32,11.85-p.release));
    const lock=arrival*(1-departure),free=1-lock;
    // Carry the same slow currents through arrival, hold and release.
    // Taper displacement near the boundary and anchor both rim bands.
    let tx=p.x,ty=p.y;
    if(p.drift && lock>0){
      const flow=p.drift*lock;
      const phase=t*(.59+.22*p.distance)+p.phase;
      tx+=flow*(.73*sin(5*p.y+t*.88)+.27*cos(phase));
      ty+=flow*(.68*cos(5*p.x-t*.72)+.32*sin(phase));
    }
    if(lock===1){
      out.x=tx*rx;out.y=ty*ry;out.lock=1;out.bow=0;
      return;
    }
    const wave=p.phase+t*.34;
    const dx=p.side*w*(.058+.51*p.distance+.049*cos(wave));
    const dy=h*(p.spread+.14*sin(p.distance*5+t*.38+p.side*1.6)+.056*sin(wave));
    // The return current bends away from the incoming stream. Adjacent
    // points share a curl, with a small amount of independent drift.
    const bow=4*lock*free;
    const bend=(departure>0?-1:1)*bow;
    const swirl=p.u*4.6+p.distance*1.25+t*.24;
    out.x=dx*free+tx*rx*lock+r*p.side*(bend*.14*sin(swirl)+bow*.044*cos(wave));
    out.y=dy*free+ty*ry*lock+ry*(bend*.175*cos(swirl)+bow*.052*sin(wave));
    out.lock=lock;
    out.bow=bow;
  }
  const point={},tail={};
  const centerY=still ? .615 : .51;
  hero.style.setProperty("--shield-center", (centerY*100)+"%");
  const shieldHeight=still ? .343 : .338;

  // Sample once so the moving contour lines follow the particle silhouette.
  const contour=Array.from({length:145},(_,i)=>rim(Math.min(.999999,i/144)));
  function filaments(t,rx,ry,strength){
    c.save();
    const ink=c.createLinearGradient(0,-ry,0,ry);
    for(const [stop,color] of [[0,'#97fff5'],[.2,'#38dfff'],[.48,'#356eff'],[.75,'#398cff'],[1,'#59fff2']])
      ink.addColorStop(stop,color);
    c.strokeStyle=ink;
    c.lineJoin='round';
    for(const side of [-1,1]){
      const phase=t*.85+side*.65;
      // Fan out at the shoulders and rejoin at the crown and tip.
      for(let j=0;j<16;j++){
        const f=j/15;
        c.beginPath();
        for(let i=0;i<contour.length;i++){
          const u=i/144,[x,y]=contour[i];
          const wave=sin(11*u-phase+f*2.7);
          const k=1.012+sin(Math.PI*u)*(.035+.055*wave)*f+.018*f;
          c.lineTo(side*x*rx*k,y*ry*k);
        }
        c.lineWidth=j===0?1.1:.7;
        c.globalAlpha=strength*(j===0?.52:.14-.08*f);
        c.stroke();
      }
      // One moving highlight per side.
      const u=.5+.49*sin(phase*.58);
      const [x,y]=rim(u);
      glow(side*x*rx,y*ry,r*.46,.31*strength);
      glow(side*x*rx,y*ry,r*.13,.42*strength);
    }
    c.restore();
  }

  function shield(t){
    const clock=t%12, formed=envelope(clock);
    const rx=r*.94,ry=r*1.04;
    c.save();
    if(formed){
      surface(t,rx,ry,formed);
      illuminate(t,rx,ry,formed);
      filaments(t,rx,ry,formed);
    }
    const scale=Math.min(1, Math.max(.62, r/185));
    c.lineCap='round';
    for(const p of particles){
      position(p,t,rx,ry,point);
      const {x,y,lock,bow}=point;
      // Sample the same trajectory at a fixed time offset so trails stay
      // aligned with the flow regardless of refresh rate.
      if(p.size>1.55 && bow>.01){
        position(p,t-.095,rx,ry,tail);
        c.strokeStyle=p.edge?'#66f5ff':'#497fff';
        c.lineWidth=scale*.85;
        c.beginPath();c.moveTo(x,y);c.lineTo(tail.x,tail.y);
        c.globalAlpha=.38*bow;c.stroke();
        glow(x,y,10*scale,bow*.38);
      }
      const size=p.size*scale*(1+(p.edge ? -.25 : .14)*lock);
      if(!p.edge && p.size>1.98)glow(x,y,11*scale,.19+.13*lock);
      c.fillStyle=p.edge?'#76e6fa':p.distance>.6?'#6efde5':'#68aafa';
      c.globalAlpha=.24+lock*(p.edge ? .035 : -.065);
      c.fillRect(x-size/2,y-size/2,size,size);
    }
    c.restore();
  }
  function build(){
    w=canvas.clientWidth;h=canvas.clientHeight;
    r=Math.min(h*shieldHeight,w*.46);
    dpr=Math.min(1.8,devicePixelRatio,2400/w);
    canvas.width=sky.width=Math.round(w*dpr);
    canvas.height=sky.height=Math.round(h*dpr);
    const bg=sky.getContext('2d');
    bg.scale(dpr,dpr);bg.translate(w/2,h*centerY);
    const haze=bg.createRadialGradient(0,0,0,0,0,r*1.8);
    for(const [p,color] of [[0,'#041027'],[.38,'#07224a'],[.55,'#0a325b'],[.7,'#071d40'],[1,'#030c20']])
      haze.addColorStop(p,color);
    bg.fillStyle=haze;bg.fillRect(-w/2,-h*centerY,w,h);
    // Cache the cool side lighting with the sky.
    for(const side of [-1,1]){
      const x=side*r*.95,y=-side*r*.42;
      const aura=bg.createRadialGradient(x,y,0,x,y,r*1.32);
      aura.addColorStop(0,side>0?'#024bff56':'#00cfde38');
      aura.addColorStop(1,'#00135400');
      bg.fillStyle=aura;bg.fillRect(-w/2,-h*centerY,w,h);
    }
    paint();
  }
  // Curves converge at the horizon, then separate into individual strands.
  function current(t,side){
    c.save();
    if(side<0)c.rotate(Math.PI);
    const half=w/2,scale=Math.min(h,w*1.1),phase=t*.28+side*1.8;
    const opacity=1-.39*envelope(t%12);
    const color=c.createLinearGradient(-half,0,r*.85,0);
    color.addColorStop(0,'#316bff');color.addColorStop(.38,'#35cdff');
    color.addColorStop(.66,'#65ffea');color.addColorStop(1,'#2679ff00');
    c.strokeStyle=c.fillStyle=color;
    for(let i=0;i<=58;i++){
      const f=i/58;
      const y0=scale*(.07+.3*sin(f*3.8+phase*.7)+.13*f);
      const y1=scale*(.47+.25*cos(phase+f*3.5));
      const y2=r*(.76+.36*sin(phase+f*2.6));
      const y3=r*(.66+.16*cos(f*3+phase));
      const x0=-half-12,x1=-half*.6,x2=-r*.95,x3=r*.85;
      c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(x1,y1,x2,y2,x3,y3);
      c.globalAlpha=opacity*(.045+.065*(1-f)**2);
      c.lineWidth=i%13===0?1.15:.68;c.stroke();
      if(i%3)continue;
      for(let j=0;j<23;j++){
        const u=(j/23+i*.231+t*(.03+.02*f))%1,v=1-u;
        const sample=(a,b,d,e)=>a*v*v*v+3*b*v*v*u+3*d*v*u*u+e*u*u*u;
        const x=sample(x0,x1,x2,x3),y=sample(y0,y1,y2,y3);
        c.globalAlpha=opacity*(.28+.22*cos(i+t+j));
        c.fillRect(x,y,1.7,1.7);
      }
    }
    c.restore();
  }
  function paint(){
    const t=elapsed/1000;
    c.setTransform(1,0,0,1,0,0);c.drawImage(sky,0,0);
    c.setTransform(dpr,0,0,dpr,w*dpr/2,h*dpr*centerY);
    c.globalCompositeOperation='lighter';
    c.fillStyle='#a8e4ff';
    for(const [u,v,s] of stars){
      c.globalAlpha=.35+.29*sin(t*.72+v*48);
      c.fillRect((u-.5)*w+10*sin(t*.18+v*12),(v-.5)*h,s,s);
    }
    c.globalAlpha=1;
    current(t,1);current(t,-1);
    c.save();
    shield(t);
    c.restore();
    c.globalCompositeOperation='source-over';
  }
  function tick(now){
    if(now>previous){
      elapsed+=Math.min(50,now-previous);previous=now;paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    if(!paused && visible && !document.hidden){previous=performance.now();frame=requestAnimationFrame(tick);}
  }
  if(still){
    const resize=new ResizeObserver(build);
    resize.observe(canvas);
    return ()=>resize.disconnect();
  }
  const preference=()=>{paused=reduced.matches;if(paused){elapsed=4800;paint()}sync()};
  const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
  const size=new ResizeObserver(build);
  build();visibility.observe(hero);size.observe(canvas);
  reduced.addEventListener('change',preference);
  document.addEventListener('visibilitychange',sync);
  return ()=>{
    visibility.disconnect();size.disconnect();cancelAnimationFrame(frame);
    reduced.removeEventListener('change',preference);
    document.removeEventListener('visibilitychange',sync);
  };
}
