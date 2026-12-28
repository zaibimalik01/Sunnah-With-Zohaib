/* Sunnah With Zohaib — homepage top tree animation (Malik 2026-12-28)
   Gulabi sakura + green/sunehra dono mila kar. Fully offline, canvas 2D,
   koi library nahi. Darakht ek dafa khilta hai, phir sirf pankhudiyan
   girti hain aur phoolon ka rang ahista badalta rehta hai. */
(function(){
'use strict';
var main=null,wrap=null,canvas=null,ctx=null,raf=0,running=false,visible=true;
var W=0,H=0,dpr=1,branches=[],blossoms=[],petals=[],startT=0,lastT=0;
var reduced=false;
try{reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
/* deterministic pseudo-random taake darakht har dafa khoobsurat bane */
var seed=987654321;
function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
function buildTree(){
  branches=[];blossoms=[];seed=987654321;
  var baseX=W*0.5,baseY=H*0.98;
  function grow(x,y,angle,len,depth,width,delay){
    var x2=x+Math.cos(angle)*len,y2=y+Math.sin(angle)*len;
    branches.push({x1:x,y1:y,x2:x2,y2:y2,w:width,delay:delay,dur:0.55,depth:depth});
    if(depth<=0||len<7){
      var n=2+Math.floor(rnd()*3);
      for(var i=0;i<n;i++){
        blossoms.push({x:x2+(rnd()-0.5)*22,y:y2+(rnd()-0.5)*18,
          r:2.6+rnd()*3.6,delay:delay+0.45+rnd()*0.7,
          kind:rnd()<0.55?0:1,phase:rnd()*6.283});
      }
      return;
    }
    var kids=depth>5?2:(rnd()<0.72?2:3);
    for(var k=0;k<kids;k++){
      var spread=(k-(kids-1)/2)*(0.50+rnd()*0.26)+(rnd()-0.5)*0.18;
      grow(x2,y2,angle+spread,len*(0.74+rnd()*0.12),depth-1,
           Math.max(0.7,width*0.68),delay+0.34+rnd()*0.12);
    }
    if(depth<=3&&rnd()<0.75){
      blossoms.push({x:x2+(rnd()-0.5)*16,y:y2+(rnd()-0.5)*14,
        r:2.4+rnd()*3,delay:delay+0.6+rnd()*0.6,kind:rnd()<0.5?0:1,phase:rnd()*6.283});
    }
  }
  grow(baseX,baseY,-Math.PI/2,H*0.20,8,Math.max(5,H*0.028),0);
  /* phone par halka rakho: phoolon ki had */
  if(blossoms.length>620){var keep=[];for(var bi=0;bi<blossoms.length;bi+=Math.ceil(blossoms.length/620))keep.push(blossoms[bi]);blossoms=keep;}
}
function mix(a,b,t){
  return 'rgb('+Math.round(a[0]+(b[0]-a[0])*t)+','+Math.round(a[1]+(b[1]-a[1])*t)+','+Math.round(a[2]+(b[2]-a[2])*t)+')';
}
var WHITE=[255,252,248],PINK=[244,143,177],DEEPPINK=[236,105,154];
var GREEN=[74,222,128],GOLD=[246,211,101],DEEPGOLD=[212,175,55];
function blossomColor(b,t){
  /* rang badalta rahe: safed -> gulabi, sabz -> sunehra, ahista loop */
  var cyc=0.5+0.5*Math.sin(t*0.45+b.phase);
  if(b.kind===0)return mix(mix(WHITE,PINK,Math.min(1,cyc*1.4)),DEEPPINK,Math.max(0,cyc-0.55));
  return mix(mix(GREEN,GOLD,Math.min(1,cyc*1.4)),DEEPGOLD,Math.max(0,cyc-0.55));
}
function spawnPetal(t){
  if(!blossoms.length)return;
  var b=blossoms[Math.floor(Math.random()*blossoms.length)];
  petals.push({x:b.x,y:b.y,vx:-6-Math.random()*14,vy:14+Math.random()*22,
    r:2+Math.random()*2.6,rot:Math.random()*6.283,vr:(Math.random()-0.5)*2.4,
    kind:b.kind,sway:Math.random()*6.283,born:t});
}
function draw(now){
  if(!ctx)return;
  var t=(now-startT)/1000;
  ctx.clearRect(0,0,W,H);
  /* zameen ki halki lakeer */
  ctx.save();
  ctx.strokeStyle='rgba(201,162,39,0.55)';ctx.lineWidth=2;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(W*0.16,H*0.98);ctx.quadraticCurveTo(W*0.5,H*0.945,W*0.84,H*0.98);ctx.stroke();
  ctx.restore();
  /* shakhein: hari wireframe se sunehri lakdi */
  for(var i=0;i<branches.length;i++){
    var br=branches[i];
    var p=(t-br.delay)/br.dur;if(p<=0)continue;if(p>1)p=1;
    var ease=1-Math.pow(1-p,2);
    var x2=br.x1+(br.x2-br.x1)*ease,y2=br.y1+(br.y2-br.y1)*ease;
    var wood=Math.min(1,Math.max(0,(t-br.delay-0.5)/2.2));
    ctx.strokeStyle=mix([52,199,123],br.depth>4?[101,67,33]:[146,104,44],wood);
    ctx.lineWidth=br.w;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(br.x1,br.y1);ctx.lineTo(x2,y2);ctx.stroke();
    if(wood<1){ /* chamakti hari kinari jab tak shakha nayi hai */
      ctx.strokeStyle='rgba(134,239,172,'+(0.55*(1-wood))+')';
      ctx.lineWidth=Math.max(0.6,br.w*0.45);
      ctx.beginPath();ctx.moveTo(br.x1,br.y1);ctx.lineTo(x2,y2);ctx.stroke();
    }
  }
  /* phool: gulabi sakura + sabz/sunehra dono */
  for(var j=0;j<blossoms.length;j++){
    var b=blossoms[j];
    var bp=(t-b.delay)/0.8;if(bp<=0)continue;if(bp>1)bp=1;
    var r=b.r*(0.3+0.7*bp)*(1+0.06*Math.sin(t*1.6+b.phase));
    ctx.fillStyle=blossomColor(b,t);
    ctx.globalAlpha=0.55+0.45*bp;
    for(var q=0;q<3;q++){
      var a=b.phase+q*2.094+t*0.05;
      ctx.beginPath();
      ctx.ellipse(b.x+Math.cos(a)*r*0.62,b.y+Math.sin(a)*r*0.62,r*0.62,r*0.42,a,0,6.283);
      ctx.fill();
    }
    ctx.fillStyle=b.kind===0?'rgba(255,240,180,0.95)':'rgba(255,252,240,0.95)';
    ctx.beginPath();ctx.arc(b.x,b.y,Math.max(0.8,r*0.3),0,6.283);ctx.fill();
    ctx.globalAlpha=1;
  }
  /* girti pankhudiyan: gulabi aur sunehri */
  var dt=Math.min(0.05,(now-lastT)/1000||0.016);lastT=now;
  if(t>3.2&&petals.length<42&&Math.random()<0.35)spawnPetal(t);
  for(var m=petals.length-1;m>=0;m--){
    var pt=petals[m];
    pt.sway+=dt*2.2;pt.x+=(pt.vx+Math.sin(pt.sway)*16)*dt;pt.y+=pt.vy*dt;pt.rot+=pt.vr*dt;
    if(pt.y>H+8||pt.x<-10){petals.splice(m,1);continue;}
    ctx.save();ctx.translate(pt.x,pt.y);ctx.rotate(pt.rot);
    ctx.fillStyle=pt.kind===0?'rgba(244,143,177,0.88)':'rgba(246,211,101,0.9)';
    ctx.beginPath();ctx.ellipse(0,0,pt.r,pt.r*0.55,0,0,6.283);ctx.fill();
    ctx.restore();
  }
}
var lastDraw=0;
function frame(now){
  if(!running)return;
  if(now-lastDraw<33){raf=requestAnimationFrame(frame);return;}
  lastDraw=now;
  draw(now);
  raf=requestAnimationFrame(frame);
}
function start(){
  if(running||!canvas||reduced)return;
  if(!visible||document.hidden)return;
  running=true;lastT=performance.now();
  if(!startT)startT=lastT;
  raf=requestAnimationFrame(frame);
}
function stop(){running=false;if(raf)cancelAnimationFrame(raf);raf=0;}
function resize(){
  if(!canvas||!wrap)return;
  var rect=wrap.getBoundingClientRect();
  var w=Math.max(280,Math.floor(rect.width));
  var h=w<520?250:300;
  dpr=Math.min(1.5,window.devicePixelRatio||1);
  if(w===W&&h===H&&canvas.width===Math.floor(w*dpr))return;
  W=w;H=h;
  canvas.width=Math.floor(W*dpr);canvas.height=Math.floor(H*dpr);
  canvas.style.height=H+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  buildTree();petals=[];
  if(reduced){startT=performance.now()-9000;draw(performance.now());}
}
function mount(){
  main=document.getElementById('main');
  if(!main)return;
  var daily=document.getElementById('daily');
  if(!daily){ /* homepage nahi hai, animation hata do */
    if(wrap&&wrap.parentNode)wrap.parentNode.removeChild(wrap);
    wrap=null;canvas=null;ctx=null;stop();return;
  }
  if(wrap&&wrap.parentNode===main)return;
  wrap=document.createElement('section');
  wrap.className='sakura-wrap';wrap.setAttribute('aria-hidden','true');
  canvas=document.createElement('canvas');
  canvas.className='sakura-canvas';
  wrap.appendChild(canvas);
  main.insertBefore(wrap,main.firstChild);
  ctx=canvas.getContext('2d');
  startT=0;petals=[];
  resize();start();
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){
      visible=es[0].isIntersecting;
      if(visible)start();else stop();
    },{threshold:0.05}).observe(wrap);
  }
}
function init(){
  main=document.getElementById('main');
  if(!main){setTimeout(init,300);return;}
  mount();
  new MutationObserver(function(){mount();}).observe(main,{childList:true});
  document.addEventListener('visibilitychange',function(){
    if(document.hidden)stop();else start();
  });
  var rT=0;
  window.addEventListener('resize',function(){
    clearTimeout(rT);rT=setTimeout(function(){resize();start();},180);
  },{passive:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
else init();
})();
