(function(){
'use strict';
var C=(typeof HM_CONFIG!=='undefined')?HM_CONFIG:{};
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var HOVER=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var STATIC=/[?&]static/.test(location.search);

/* sync dynamic contact & config links */
$$('[data-wa]').forEach(function(a){if(C.whatsappLink){a.href=C.whatsappLink;a.target='_blank';a.rel='noopener noreferrer'}});
$$('[data-wa-h]').forEach(function(a){if(C.hrushiLink){a.href=C.hrushiLink;a.target='_blank';a.rel='noopener noreferrer'}});
$$('[data-call]').forEach(function(a){var u=C.callLink||C.whatsappLink;if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer'}});
$$('[data-mail]').forEach(function(a){if(C.email){a.href='mailto:'+C.email;if(!a.children.length)a.textContent=C.email}});
$$('[data-phone]').forEach(function(a){if(C.whatsappNumber){a.href='tel:+'+C.whatsappNumber;a.textContent=C.phoneDisplay}});
$$('[data-loc]').forEach(function(e){if(C.location)e.textContent=C.location});
$$('[data-cfg]').forEach(function(a){var u=C[a.getAttribute('data-cfg')];if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer'}});
$$('[data-social]').forEach(function(a){
  var k=a.getAttribute('data-social');
  var u=C.socials&&C.socials[k]?C.socials[k].trim():'';
  if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.hidden=false;}
  else{a.hidden=true;}
});
var yr=$('[data-year]');if(yr)yr.textContent=new Date().getFullYear();

/* smooth scroll-to-top */
$$('.to-top').forEach(function(a){
  a.addEventListener('click',function(e){
    e.preventDefault();
    window.scrollTo({top:0,behavior:RM?'auto':'smooth'});
  });
});

/* split headlines into masked lines (preserve pre-rendered static HTML if present) */
$$('[data-lines]').forEach(function(h){
  if(h.querySelector('.ln'))return;
  h.innerHTML=h.getAttribute('data-lines').split('|').map(function(l){return '<span class="ln"><span>'+l+'</span></span>'}).join('');
});
/* split headings into chars for staggered reveal */
$$('[data-chars]').forEach(function(h){
  var txt=h.textContent.trim()||h.getAttribute('data-chars')||'';
  h.setAttribute('aria-label',txt);h.textContent='';
  var wrap=document.createElement('span');wrap.setAttribute('aria-hidden','true');
  txt.split('').forEach(function(ch,i){
    if(ch===' '){wrap.appendChild(document.createTextNode(' '));return}
    var s=document.createElement('span');s.className='ch';s.style.transitionDelay=(i*0.028)+'s';s.textContent=ch;wrap.appendChild(s);
  });
  h.appendChild(wrap);
});
/* statement word scrub */
var st=$('.statement');
if(st){
  var t=st.innerHTML.split(/(\s+)/).map(function(w){
    if(!w.trim())return w;
    var hl=/\*\*/.test(w);w=w.replace(/\*\*/g,'');
    return '<span class="w'+(hl?' hl':'')+'">'+w+'</span>';
  }).join('');
  st.innerHTML=t;
}

var doc=document.documentElement,body=document.body;
/* ---------- page transitions ---------- */
var wipe=document.createElement('div');wipe.className='wipe';wipe.innerHTML='<b>HM</b>';body.appendChild(wipe);
var wave=null,waveRing=null;
function makeWave(x,y,g){
  var d=Math.max(innerWidth,innerHeight)*2.6;
  wave=document.createElement('div');wave.className='wave';
  waveRing=document.createElement('div');waveRing.className='wave ring';
  [wave,waveRing].forEach(function(w,i){
    w.style.width=w.style.height=d+'px';w.style.left=x+'px';w.style.top=y+'px';
    w.style.background=i?'transparent':g;
    if(i)w.style.border=Math.max(2,d*0.004)+'px solid rgba(255,255,255,.85)';
    body.appendChild(w);
  });
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    wave.classList.add('go');waveRing.classList.add('go');
  })});
}
function startAnims(){body.classList.add('ready');$$('.hero .ln,.hero .rv').forEach(function(e){e.classList.add('in')})}

var first=!sessionStorage.getItem('hm_seen')&&!STATIC&&$('body.home');
var waveIn=!!sessionStorage.getItem('hm_wave')&&!STATIC;
var navIn=!!sessionStorage.getItem('hm_nav')&&!STATIC;
var waveG=sessionStorage.getItem('hm_wave_g')||'linear-gradient(135deg,#2B5CFF,#6D5CFF)';
sessionStorage.removeItem('hm_wave');sessionStorage.removeItem('hm_wave_g');sessionStorage.removeItem('hm_nav');

if(waveIn){
  var d=Math.max(innerWidth,innerHeight)*2.6;
  wave=document.createElement('div');wave.className='wave in';wave.style.width=wave.style.height=d+'px';
  wave.style.left='50%';wave.style.top='42%';wave.style.background=waveG;wave.style.transform='translate(-50%,-50%) scale(1)';
  body.appendChild(wave);startAnims();
  requestAnimationFrame(function(){requestAnimationFrame(function(){wave.classList.add('go');setTimeout(function(){wave&&wave.remove();wave=null},820)})});
}else if(first){
  sessionStorage.setItem('hm_seen','1');
  var L=document.createElement('div');L.className='loader pre';L.innerHTML='<img src="assets/images/logo.png" alt=""><b>LOADING ASSETS</b><div class="pre-bar"><i></i></div><span class="pre-n">0%</span>';body.appendChild(L);
  var pn=L.querySelector('.pre-n'),pb=L.querySelector('.pre-bar i'),t0=performance.now(),PDUR=1050;
  (function ptick(t){
    var p=Math.min(1,(t-t0)/PDUR);pn.textContent=Math.round(p*100)+'%';pb.style.transform='scaleX('+p+')';
    if(p<1){requestAnimationFrame(ptick)}else{L.classList.add('done');startAnims();setTimeout(function(){L.remove()},950)}
  })(t0);
}else if(navIn){
  body.classList.add('entering');
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    body.classList.add('enter-go');
    setTimeout(startAnims,300);
    setTimeout(function(){body.classList.remove('entering','enter-go')},820);
  })});
}else{setTimeout(startAnims,60)}

/* internal link clicks -> diagonal wipe (skip wipe for same-page hash anchors) */
function normPath(p){return (p||'/').replace(/\/index\.html$/,'/').replace(/\.html$/,'')}
$$('a[href]').forEach(function(a){
  var h=a.getAttribute('href');
  if(!h||h.charAt(0)==='#'||/^(https?:|mailto:|tel:|javascript:)/.test(h)||a.target==='_blank')return;
  if(a.closest('[data-wave]'))return;
  a.addEventListener('click',function(e){
    if(e.metaKey||e.ctrlKey||e.shiftKey||RM){return}
    var dest;
    try{dest=new URL(h,location.href)}catch(_){dest=null}
    if(dest&&dest.origin===location.origin&&normPath(dest.pathname)===normPath(location.pathname)&&dest.hash){
      var targetEl=document.getElementById(dest.hash.slice(1));
      if(targetEl){
        e.preventDefault();
        body.classList.remove('menu-open');
        targetEl.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});
        try{history.replaceState(null,'',dest.hash)}catch(_){}
        return;
      }
    }
    e.preventDefault();
    body.classList.remove('menu-open');body.classList.add('leaving');sessionStorage.setItem('hm_nav','1');
    setTimeout(function(){location.href=h},770);
  });
});

/* project cards -> wave open */
$$('[data-wave]').forEach(function(card){
  var target=card.getAttribute('data-wave');if(!target)return;
  var g=getComputedStyle(card).getPropertyValue('--waveg').trim()||'linear-gradient(135deg,#2B5CFF,#6D5CFF)';
  function go(x,y){
    sessionStorage.setItem('hm_wave','1');sessionStorage.setItem('hm_wave_g',g);
    makeWave(x,y,g);setTimeout(function(){location.href=target},RM?0:760);
  }
  card.addEventListener('click',function(e){
    if(e.metaKey||e.ctrlKey||e.shiftKey)return;
    if(e.target.closest('a')&&!e.target.closest('a').hasAttribute('data-wave-self'))return;
    e.preventDefault();go(e.clientX,e.clientY);
  });
  card.addEventListener('keydown',function(e){
    if(e.target.closest('a'))return;
    if(e.key==='Enter'||e.key===' '){e.preventDefault();go(innerWidth/2,innerHeight/2)}
  });
});

window.addEventListener('pageshow',function(e){
  if(e.persisted){
    body.classList.remove('leaving','entering','enter-go','menu-open');
    if(wave){wave.remove();wave=null}
    if(waveRing){waveRing.remove();waveRing=null}
    startAnims();
  }
});

/* nav */
var nav=$('.nav'),lastY=0;
$$('.burger').forEach(function(b){
  b.addEventListener('click',function(){
    var open=body.classList.toggle('menu-open');
    b.setAttribute('aria-expanded',open?'true':'false');
  });
});

/* reveal */
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null;
$$('.rv,.rv-l,.rv-r,.rv-s,.rv-m,.ln,[data-chars],.fbcard,[data-in]').forEach(function(e){if(e.closest('.hero'))return;if(io)io.observe(e);else e.classList.add('in')});

/* cursor + magnetic + tilt */
if(HOVER&&!RM){
  var cu=document.createElement('div');cu.className='cur';body.appendChild(cu);
  var cx=0,cy=0,tx=0,ty=0;
  window.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY});
  (function loop(){cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cu.style.left=cx+'px';cu.style.top=cy+'px';requestAnimationFrame(loop)})();
  document.addEventListener('mouseover',function(e){cu.classList.toggle('big',!!e.target.closest('a,button,.btn,.dom,.work,.tile,.pcard,.fcard'))});
  $$('.btn').forEach(function(b){
    if(b.closest('form.f'))return;
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.22)+'px,'+((e.clientY-r.top-r.height/2)*.32)+'px)'});
    b.addEventListener('mouseleave',function(){b.style.transform=''});
  });
  $$('.work,.tile,.fcard,.pc').forEach(function(c){
    c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(1000px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg) translateZ(0)'});
    c.addEventListener('mouseleave',function(){c.style.transform=''});
  });
}

/* scroll loop */
var P=0,words=$$('.statement .w'),bar=$('.prog'),steps=$$('.step,.svc'),par=$$('[data-speed]');
var heroC=$('.hero .wrap'),mqTrack=$('.mq .tr'),lastScrollY=scrollY,vel=0,heroT=0,heroGoal=0;
(function heroTick(){
  if(heroC){
    heroT+=(heroGoal-heroT)*.12;
    if(Math.abs(heroGoal-heroT)<.0005)heroT=heroGoal;
    heroC.style.transform='translate3d(0,'+(heroT*-70)+'px,0)';
    heroC.style.opacity=1-heroT*.85;
  }
  requestAnimationFrame(heroTick);
})();
window.HM={scroll:0,mx:0,my:0};
addEventListener('mousemove',function(e){HM.mx=e.clientX/innerWidth-.5;HM.my=e.clientY/innerHeight-.5});
function onScroll(){
  var y=scrollY,max=Math.max(1,doc.scrollHeight-innerHeight);P=y/max;HM.scroll=P;HM.y=y;
  if(bar)bar.style.transform='scaleX('+P+')';
  if(nav){nav.classList.toggle('hide',y>lastY&&y>200&&!body.classList.contains('menu-open'));lastY=y}
  if(words.length){var r2=st.getBoundingClientRect(),pr=(innerHeight*.85-r2.top)/(r2.height+innerHeight*.35);pr=Math.min(1,Math.max(0,pr));var n=Math.round(pr*words.length);words.forEach(function(w,i){w.classList.toggle('on',i<n)})}
  steps.forEach(function(s,i){var nx=steps[i+1];if(!nx)return;var r=nx.getBoundingClientRect(),sr=s.getBoundingClientRect();var k=Math.min(1,Math.max(0,(innerHeight-r.top)/innerHeight));if(sr.top<=innerHeight*.5){s.style.transform='scale('+(1-k*.04)+')'}});
  par.forEach(function(e){var r=e.getBoundingClientRect();e.style.transform='translate3d(0,'+((r.top-innerHeight/2)*parseFloat(e.getAttribute('data-speed')))+'px,0)'});
  if(heroC){heroGoal=Math.min(1,y/(innerHeight*.9))}
  vel+=((y-lastScrollY)-vel)*.12;lastScrollY=y;
  if(mqTrack&&!RM){var sk=Math.max(-8,Math.min(8,vel*.12));mqTrack.style.transform='skewX('+(-sk)+'deg)'}
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

var glHome=document.body.classList.contains('home');
function glFade(){
  var c=document.getElementById('gl');if(!c)return;
  var y=scrollY,s0=innerHeight*.7,s1=innerHeight*1.9;
  var b=innerWidth<700?(glHome?.38:.24):(glHome?.8:.26);
  c.style.opacity=(y<=s0?b:Math.max(.12,b*(1-(y-s0)/(s1-s0)))).toFixed(3);
}
addEventListener('scroll',glFade,{passive:true});addEventListener('resize',glFade);glFade();

/* contact form -> WhatsApp */
var f=$('form.f');
if(f){
  var ferr=f.querySelector('[data-err]');
  var fsent=f.querySelector('[data-sent]');
  var lastSubmitTo='manoj';
  $$('button[type="submit"][data-to]',f).forEach(function(btn){
    btn.addEventListener('click',function(){lastSubmitTo=btn.getAttribute('data-to')||'manoj'});
  });
  var RULES={
    name:{test:function(v){return v.trim().length>=2},msg:'Please enter your name (at least 2 letters).'},
    phone:{test:function(v){var digits=v.replace(/[^0-9]/g,'');return digits.length>=10&&digits.length<=15&&/^\+?[0-9][0-9 \-]{7,18}$/.test(v.trim())},msg:'Enter a valid 10-digit or +91 phone number.'},
    email:{test:function(v){return /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.trim())},msg:'Enter a valid email address, like you@example.com.'},
    type:{test:function(v){return !!v},msg:'Please choose a service.'},
    msg:{test:function(v){return v.trim().length>=10},msg:'Tell us a little more (at least 10 characters).'}
  };
  function fieldOf(input){return input.closest('label')}
  function errEl(input){
    var l=fieldOf(input);
    var e=l&&l.querySelector('.f-field-err');
    if(!e&&l){e=document.createElement('small');e.className='f-field-err';e.setAttribute('aria-live','polite');l.appendChild(e)}
    return e;
  }
  function check(input,quiet){
    var r=RULES[input.name];if(!r)return true;
    var ok=r.test(input.value||''),l=fieldOf(input),e=errEl(input);
    if(ok){
      l.classList.remove('bad');l.classList.add('ok');
      input.setAttribute('aria-invalid','false');
      if(e)e.textContent='';
    }else{
      l.classList.remove('ok');
      if(!quiet){
        l.classList.add('bad');
        input.setAttribute('aria-invalid','true');
        if(e)e.textContent=r.msg;
      }
    }
    return ok;
  }
  $$('input,select,textarea',f).forEach(function(inp){
    errEl(inp);
    inp.addEventListener('blur',function(){if(inp.value)check(inp)});
    inp.addEventListener('input',function(){if(fieldOf(inp).classList.contains('bad'))check(inp)});
    inp.addEventListener('change',function(){check(inp)});
  });
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var firstBad=null;
    $$('input,select,textarea',f).forEach(function(inp){if(!check(inp)&&!firstBad)firstBad=inp});
    if(firstBad){
      if(ferr){ferr.textContent='Please fix the highlighted fields above.';ferr.hidden=false;}
      if(fsent)fsent.hidden=true;
      firstBad.focus();
      return;
    }
    if(ferr)ferr.hidden=true;
    var to=(e.submitter&&e.submitter.getAttribute('data-to'))||lastSubmitTo||'manoj';
    var d=new FormData(f);
    var num=(to==='hrushi'?C.hrushiNumber:C.whatsappNumber)||'919492077857';
    var who=to==='hrushi'?'B.Hrushikesh':'N.Manoj';
    var m='Hi HM Technologies,\nName: '+d.get('name').trim()+'\nPhone: '+d.get('phone').trim()+'\nEmail: '+d.get('email').trim()+'\nService: '+d.get('type')+'\n\n'+d.get('msg').trim();
    var waUrl='https://wa.me/'+num+'?text='+encodeURIComponent(m);
    if(fsent){
      fsent.innerHTML='<span>Message ready for '+who+'.</span><a href="'+waUrl+'" target="_blank" rel="noopener noreferrer">Open WhatsApp &rarr;</a>';
      fsent.hidden=false;
    }
    var tmp=document.createElement('a');
    tmp.href=waUrl;tmp.target='_blank';tmp.rel='noopener noreferrer';
    document.body.appendChild(tmp);tmp.click();tmp.remove();
  });
}

/* ===================== 3D scene ===================== */
var cv=$('#gl');if(cv&&window.THREE&&!RM){
try{
  var T=THREE,small=innerWidth<700;
  var R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:!small,powerPreference:'high-performance',preserveDrawingBuffer:STATIC});
  R.setPixelRatio(Math.min(devicePixelRatio||1,small?1.5:2));
  R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.06;
  if(T.SRGBColorSpace)R.outputColorSpace=T.SRGBColorSpace;
  var S=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.1,120);cam.position.set(0,.4,9);
  var envS=new T.Scene();
  var gc=document.createElement('canvas');gc.width=16;gc.height=256;
  var gx=gc.getContext('2d');var grd=gx.createLinearGradient(0,0,0,256);
  grd.addColorStop(0,'#dfe9ff');grd.addColorStop(.45,'#f7f4ee');grd.addColorStop(.75,'#ffd9b8');grd.addColorStop(1,'#1b2a6b');
  gx.fillStyle=grd;gx.fillRect(0,0,16,256);
  var envTex=new T.CanvasTexture(gc);envTex.mapping=T.EquirectangularReflectionMapping;if(T.SRGBColorSpace)envTex.colorSpace=T.SRGBColorSpace;
  envS.add(new T.Mesh(new T.SphereGeometry(60,32,16),new T.MeshBasicMaterial({map:envTex,side:T.BackSide})));
  function lightBox(w,h,c,x,y,z){var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c}));m.position.set(x,y,z);m.lookAt(0,0,0);envS.add(m)}
  lightBox(30,14,0xffffff,0,26,10);
  lightBox(18,10,0xbfd4ff,-24,6,-12);
  lightBox(16,9,0xffc49a,24,-4,-10);
  lightBox(10,22,0x8fb0ff,-14,-18,14);
  var pm=new T.PMREMGenerator(R);pm.compileCubemapShader();
  S.environment=pm.fromScene(envS,0.06).texture;
  var key=new T.DirectionalLight(0xffffff,2.1);key.position.set(6,8,7);S.add(key);
  var rim=new T.DirectionalLight(0x88a6ff,1.05);rim.position.set(-7,-3,-6);S.add(rim);
  var warm=new T.PointLight(0xff8a3c,26,0,2);warm.position.set(-4,-2,4);S.add(warm);
  S.add(new T.AmbientLight(0xffffff,.25));
  var grp=new T.Group();S.add(grp);
  var shape=body.getAttribute('data-shape')||'browser';
  var chrome=new T.MeshPhysicalMaterial({color:0x2B5CFF,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.25});
  var accent=new T.MeshPhysicalMaterial({color:0xFF6B1A,metalness:1,roughness:.2,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.2});
  var pearl=new T.MeshPhysicalMaterial({color:0xf4f6ff,metalness:.35,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3});
  function buildShape(kind){
    var g2=new T.Group(),seg=small?24:48;
    function M(geo2,mat,x,y,z){var m=new T.Mesh(geo2,mat);m.position.set(x||0,y||0,z||0);g2.add(m);return m}
    if(kind==='phone'){
      M(new T.BoxGeometry(1.7,3.2,.26),chrome);
      M(new T.BoxGeometry(1.42,2.66,.28),pearl,0,.06,.02);
      M(new T.BoxGeometry(1.1,.2,.29),chrome,0,1.02,.03);
      M(new T.BoxGeometry(.9,.34,.29),accent,-.12,.55,.03);
      M(new T.BoxGeometry(.9,.1,.29),chrome,-.06,.24,.03);
      M(new T.BoxGeometry(.9,.1,.29),chrome,-.06,.04,.03);
      M(new T.BoxGeometry(.42,.3,.29),accent,.38,-.32,.03);
      M(new T.BoxGeometry(.42,.3,.29),new T.MeshPhysicalMaterial({color:0x17B978,metalness:.8,roughness:.2,clearcoat:1}),-.32,-.32,.03);
      var hb=M(new T.CylinderGeometry(.15,.15,.29,seg),accent,0,-1.34,.03);hb.rotation.x=Math.PI/2;
      var cam2=M(new T.CylinderGeometry(.06,.06,.28,20),pearl,.5,1.42,.02);cam2.rotation.x=Math.PI/2;
    }else if(kind==='chat'){
      M(new T.BoxGeometry(2.9,1.85,.7),chrome,0,.42,0);
      var tail=M(new T.BoxGeometry(.72,.72,.6),accent,-.95,-.6,0);tail.rotation.z=Math.PI/4;
      for(var i=0;i<3;i++)M(new T.SphereGeometry(.17,20,20),pearl,-.8+i*.8,.42,.42);
      M(new T.BoxGeometry(1.7,1.0,.55),accent,1.15,-1.15,.35);
      var t3=M(new T.BoxGeometry(.45,.45,.45),pearl,1.75,-1.5,.35);t3.rotation.z=Math.PI/4;
      M(new T.BoxGeometry(1.1,.14,.56),pearl,1.15,-1.02,.36);
      M(new T.BoxGeometry(.7,.14,.56),pearl,.95,-1.28,.36);
    }else if(kind==='gear'){
      M(new T.TorusGeometry(1.25,.52,small?24:40,small?48:96),chrome);
      for(var j=0;j<8;j++){var an=j/8*Math.PI*2;var t2=M(new T.BoxGeometry(.52,.66,.55),accent,Math.cos(an)*1.95,Math.sin(an)*1.95,0);t2.rotation.z=an}
      var hub=M(new T.CylinderGeometry(.48,.48,.62,seg),pearl,0,0,0);hub.rotation.x=Math.PI/2;
      var g3=new T.Group();g3.position.set(2.6,1.7,-.5);g3.scale.setScalar(.55);
      var gg=new T.Mesh(new T.TorusGeometry(1.25,.52,small?24:40,small?48:96),accent);g3.add(gg);
      for(var j2=0;j2<8;j2++){var an2=j2/8*Math.PI*2;var tt=new T.Mesh(new T.BoxGeometry(.52,.66,.55),pearl);tt.position.set(Math.cos(an2)*1.95,Math.sin(an2)*1.95,0);tt.rotation.z=an2;g3.add(tt)}
      g2.add(g3);g2.userData.gear2=g3;
    }else if(kind==='code'){
      M(new T.BoxGeometry(3.3,2.2,.24),chrome,0,0,-.5);
      M(new T.BoxGeometry(3.3,.4,.26),accent,0,.9,-.48);
      for(var d=0;d<3;d++)M(new T.SphereGeometry(.07,14,14),pearl,-1.42+d*.26,.9,-.32);
      var l1=M(new T.BoxGeometry(1.5,.4,.4),chrome,-.95,.42,-.2);l1.rotation.z=-.72;
      var l2=M(new T.BoxGeometry(1.5,.4,.4),chrome,-.95,-.42,-.2);l2.rotation.z=.72;
      var r1=M(new T.BoxGeometry(1.5,.4,.4),accent,.95,.42,-.2);r1.rotation.z=.72;
      var r2=M(new T.BoxGeometry(1.5,.4,.4),accent,.95,-.42,-.2);r2.rotation.z=-.72;
      var sl=M(new T.BoxGeometry(1.9,.26,.26),pearl,0,0,-.2);sl.rotation.z=-.4;
      M(new T.BoxGeometry(.14,.5,.3),accent,-.1,-.72,-.2);
    }else if(kind==='mail'){
      M(new T.BoxGeometry(3.0,2.0,.55),chrome,0,-.15,0);
      var f1=M(new T.BoxGeometry(1.95,.32,.12),accent,-.79,.42,.32);f1.rotation.z=-.6;
      var f2=M(new T.BoxGeometry(1.95,.32,.12),accent,.79,.42,.32);f2.rotation.z=.6;
      M(new T.SphereGeometry(.42,seg,seg),accent,1.55,1.05,.2);
      M(new T.SphereGeometry(.18,20,20),pearl,1.55,1.05,.55);
    }else if(kind==='cloud'){
      M(new T.SphereGeometry(1.2,seg,seg),chrome,-.95,-.05,0);
      M(new T.SphereGeometry(1.55,seg,seg),pearl,.35,.3,.1);
      M(new T.SphereGeometry(1.0,seg,seg),accent,1.45,-.2,-.1);
      M(new T.BoxGeometry(4.0,1.05,1.15),chrome,.15,-.85,0);
    }else{
      M(new T.BoxGeometry(3.6,2.5,.22),chrome,0,.35,0);
      M(new T.BoxGeometry(3.28,2.14,.24),pearl,0,.35,.02);
      M(new T.BoxGeometry(3.28,.34,.25),accent,0,1.22,.03);
      for(var k=0;k<3;k++)M(new T.SphereGeometry(.06,14,14),pearl,-1.44+k*.2,1.22,.16);
      M(new T.BoxGeometry(1.5,.86,.06),accent,-.72,.5,.14);
      M(new T.BoxGeometry(1.2,.14,.06),chrome,.75,.86,.14);
      M(new T.BoxGeometry(1.2,.14,.06),chrome,.75,.56,.14);
      M(new T.BoxGeometry(.7,.14,.06),new T.MeshPhysicalMaterial({color:0x17B978,metalness:.8,roughness:.2,clearcoat:1}),.5,.26,.14);
      M(new T.BoxGeometry(.9,.4,.06),new T.MeshPhysicalMaterial({color:0x6D5CFF,metalness:.8,roughness:.2,clearcoat:1}),-.9,-.42,.14);
      M(new T.BoxGeometry(1.0,.14,.06),chrome,.6,-.28,.14);
      M(new T.BoxGeometry(.6,.14,.06),accent,.4,-.52,.14);
      M(new T.BoxGeometry(4.0,.16,2.2),chrome,0,-1.05,.6);
      M(new T.BoxGeometry(1.1,.17,.9),pearl,0,-1.05,.95);
      var cam3=M(new T.CylinderGeometry(.05,.05,.24,16),pearl,0,1.62,.02);cam3.rotation.x=Math.PI/2;
    }
    return g2;
  }
  var main=buildShape(shape);grp.add(main);
  var orbs=[],ocol=[0x2B5CFF,0xFF6B1A,0xFFB020,0x6D5CFF,0x0EA8CC,0xf4f6ff];
  var nO=small?5:8;
  for(var j=0;j<nO;j++){
    var isPearl=j%3===2;
    var om=new T.MeshPhysicalMaterial({color:ocol[j%ocol.length],metalness:isPearl?.35:1,roughness:isPearl?.08:.14,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.35});
    var ob=new T.Mesh(new T.SphereGeometry(.24+Math.random()*.2,small?24:40,small?24:40),om);
    ob.userData={a:j/nO*Math.PI*2,r:2.7+Math.random()*1.3,y:(Math.random()-.5)*2.2,sp:.12+Math.random()*.22};
    grp.add(ob);orbs.push(ob);
  }
  var ringM=new T.MeshPhysicalMaterial({color:0xFF6B1A,metalness:1,roughness:.22,envMapIntensity:1.2});
  var r1=new T.Mesh(new T.TorusGeometry(3.4,.05,16,220),ringM);r1.rotation.x=1.25;grp.add(r1);
  var r2=new T.Mesh(new T.TorusGeometry(3.9,.035,16,220),new T.MeshPhysicalMaterial({color:0x9db4ff,metalness:1,roughness:.3,envMapIntensity:1}));r2.rotation.x=1.95;r2.rotation.y=.5;grp.add(r2);
  var N=small?320:800,pg=new T.BufferGeometry(),pa=new Float32Array(N*3);
  for(var i=0;i<N;i++){var u=Math.random()*6.283,v=Math.acos(2*Math.random()-1),rad=4+Math.random()*7;pa[i*3]=rad*Math.sin(v)*Math.cos(u);pa[i*3+1]=rad*Math.sin(v)*Math.sin(u)*.7;pa[i*3+2]=rad*Math.cos(v)-2}
  pg.setAttribute('position',new T.BufferAttribute(pa,3));
  var pts=new T.Points(pg,new T.PointsMaterial({color:0x0B1030,size:small?.035:.028,transparent:true,opacity:.4,sizeAttenuation:true}));S.add(pts);
  var pal=[0x2B5CFF,0x6D5CFF,0xFF6B1A,0x0EA8CC];var cc=new T.Color(),cc2=new T.Color();
  function resize(){var w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();small=w<700}
  resize();addEventListener('resize',resize);
  if(innerWidth>=900){grp.position.x=glHome?7.9:5.3;grp.scale.setScalar(glHome?.55:.7)}
  else{grp.position.y=glHome?4.35:3.55;grp.scale.setScalar(glHome?.34:.4)}
  var clock=new T.Clock(),sm=0,smx=0,smy=0,vis=true;
  document.addEventListener('visibilitychange',function(){vis=!document.hidden});
  function frame(){
    requestAnimationFrame(frame);if(!vis)return;
    var t=clock.getElapsedTime(),p=HM.scroll||0;sm+=(p-sm)*.07;smx+=(HM.mx-smx)*.06;smy+=(HM.my-smy)*.06;
    var seg=sm*(pal.length-1),i0=Math.floor(seg),i1=Math.min(pal.length-1,i0+1),k=seg-i0;
    cc.set(pal[i0]);cc2.set(pal[i1]);cc.lerp(cc2,k);
    chrome.color.copy(cc);ringM.color.copy(cc2);
    var wide=innerWidth>=900;
    var tx=wide?Math.sin(sm*Math.PI*2.6+.6)*2.4+.6:0,ty=wide?0:3.1-sm*1.6,sc=wide?.92-sm*.14:.44;
    if(sm<.02){
      if(wide){tx=glHome?7.9:5.3;sc=glHome?.55:.7}
      else{ty=glHome?4.35:3.55;sc=glHome?.34:.4}
    }
    grp.position.x+=(tx-grp.position.x)*.05;grp.position.y+=(ty-grp.position.y)*.05;
    var s2=grp.scale.x+(sc-grp.scale.x)*.05;grp.scale.setScalar(s2);
    grp.rotation.y=t*.1+sm*7+smx*.7;grp.rotation.x=sm*3.5+smy*.5+Math.sin(t*.25)*.1;
    r1.rotation.z=t*.22;r2.rotation.z=-t*.16;if(main.userData&&main.userData.gear2)main.userData.gear2.rotation.z=-t*.34;
    pts.rotation.y=t*.015+sm*1.2;
    orbs.forEach(function(c){var d=c.userData,a=d.a+t*d.sp+sm*3;c.position.set(Math.cos(a)*d.r,d.y+Math.sin(t*.6+d.a)*.35,Math.sin(a)*d.r*.75-1);c.rotation.y=t*.5});
    cam.position.x=smx*.7;cam.position.y=.4-smy*.5;cam.lookAt(grp.position.x*.3,0,0);
    R.render(S,cam);
  }
  frame();
}catch(err){cv.style.display='none';body.classList.add('nogl')}
}else if(cv){cv.style.display='none';body.classList.add('nogl')}

/* founder modal */
var SHARED_SKILLS=['Python','JavaScript','TypeScript','React','React Native','Tailwind CSS','Firebase','AI Agents','AI Automations','Web Development','UI/UX','Groq AI'];
var FOUNDERS={
  manoj:{
    name:'N.Manoj',photo:'assets/images/manoj.jpg',tag:'Co-founder - HM Technologies',wa:C.whatsappLink,
    facts:['Co-founder of HM Technologies','Andhra Pradesh, India','You talk to him directly, no middlemen'],
    tags:SHARED_SKILLS,
    projects:[['Edu-Skills AI','Study planner with AI assistant - first client project, live'],['Hospital Token System','Live token booking system for hospitals'],['WEBISCRAP','9-agent AI web scraper - capstone project'],['Eagle-AI','Agentic personal assistant, Jarvis-style'],['Phone Control','ADB tool: control an Android phone from a computer']]
  },
  hrushi:{
    name:'B.Hrushikesh',photo:'assets/images/hrushi.jpg',tag:'Co-founder - HM Technologies',wa:C.hrushiLink,
    facts:['Co-founder of HM Technologies','Andhra Pradesh, India','You talk to him directly, no middlemen'],
    tags:SHARED_SKILLS,
    projects:[['EduSkills AI','AI-powered study planner with quizzes and reminders'],['Spice Haven','Restaurant website with cart-to-WhatsApp ordering'],['Smart Classroom','Digital circular system for colleges'],['Smart College Network','Cisco Packet Tracer TCP/IP simulation'],['Career Guidance AI','AI placement-prep system - currently building']]
  }
};
var fmodal=$('#fmodal');
if(fmodal){
  var fmPh=$('#fmPh'),fmName=$('#fmName'),fmFacts=$('#fmFacts'),fmCta=$('#fmCta'),lastTrigger=null;
  function openF(k,trigger){
    var f=FOUNDERS[k];if(!f)return;
    lastTrigger=trigger||document.activeElement;
    fmName.textContent=f.name;$('#fmTag').textContent=f.tag;
    fmPh.classList.add('haspic');
    fmPh.innerHTML='<img class="fpic" src="'+f.photo+'" alt="Photo of '+f.name+'">';
    fmFacts.innerHTML=f.facts.map(function(x){return '<li>'+x+'</li>'}).join('');
    $('#fmTags').innerHTML=f.tags.map(function(x){return '<span>'+x+'</span>'}).join('');
    $('#fmProjs').innerHTML=f.projects.map(function(p){return '<div class="fm-p"><b>'+p[0]+'</b><small>'+p[1]+'</small></div>'}).join('');
    if(fmCta){
      fmCta.href=f.wa||C.whatsappLink;
      fmCta.innerHTML='Chat with '+f.name+' <span class="ar">&rarr;</span>';
    }
    fmodal.classList.add('open');fmodal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
    var xBtn=$('.fmodal-x',fmodal);if(xBtn)xBtn.focus();
  }
  function closeF(){
    if(!fmodal.classList.contains('open'))return;
    fmodal.classList.remove('open');fmodal.setAttribute('aria-hidden','true');document.body.style.overflow='';
    if(lastTrigger&&typeof lastTrigger.focus==='function')lastTrigger.focus();
  }
  $$('[data-founder]').forEach(function(el){
    el.addEventListener('click',function(){openF(el.getAttribute('data-founder'),el)});
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openF(el.getAttribute('data-founder'),el)}});
  });
  $$('[data-fclose]').forEach(function(el){el.addEventListener('click',closeF)});
  addEventListener('keydown',function(e){if(e.key==='Escape')closeF()});
}

/* FAQ accordion */
$$('.faq-q').forEach(function(q){
  q.addEventListener('click',function(){
    var item=q.parentElement,open=item.classList.contains('open');
    $$('.faq-item.open').forEach(function(o){o.classList.remove('open');o.querySelector('.faq-q').setAttribute('aria-expanded','false')});
    if(!open){item.classList.add('open');q.setAttribute('aria-expanded','true')}
  });
});
})();
