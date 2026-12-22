/* Weihnachtsgruß auf der Startseite: Weihnachtsmann mit Schnee.
   Dazu Schneeflocken am Mauszeiger auf allen Seiten.
   Vorlage: weihnachten.js von te-postbox.de.
   Läuft nur im Zeitraum VON bis BIS und schaltet sich danach selbst ab.
   Desktop (ab 1001px): Fenster in der Mitte. Handy und Tablet: kleine Karte am unteren Rand,
   die Seite bleibt bedienbar (Google-Vorgabe zu störenden Einblendungen).
   Speichert nichts im Browser: erscheint beim Aufruf von außen, nicht beim Klicken innerhalb der Seite.
   Die Flocken am Mauszeiger laufen nur mit echter Maus und nicht bei "Bewegung reduzieren". */
(function(){
  var VON=new Date('2026-12-22T00:00:00+01:00');
  var BIS=new Date('2027-01-01T00:00:00+01:00');
  var jetzt=new Date();
  if(jetzt<VON||jetzt>=BIS)return;

  var ruhig=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var spurNachVorn=ruhig?function(){}:mausSchnee();

  /* ab hier nur das Fenster, nur auf der Startseite */
  if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
  if(document.referrer.indexOf(location.origin+'/')===0)return;
  var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
  if(nav&&nav.type==='back_forward')return;
  if(!window.HTMLDialogElement)return;

  var css=`
.xm{position:fixed;border:0;padding:0;background:none;color:var(--text);font-family:var(--font);overflow:hidden}
.xm *{box-sizing:border-box}
.xm-card{position:relative;background:#fff;overflow:hidden;outline:0}
.xm-scene{position:relative;overflow:hidden;background:#cbd8e8}
.xm-scene svg{display:block;width:100%;height:100%}
.xm-scene canvas,.xm-sky{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.xm-h{font-weight:700;line-height:1.1;letter-spacing:-.02em;color:var(--red);text-wrap:balance}
.xm-p{color:var(--text-mid);line-height:1.5;text-wrap:balance}
.xm-x{position:absolute;top:.5rem;right:.5rem;z-index:2;width:44px;height:44px;border:0;border-radius:50%;background:#fff;color:var(--text);cursor:pointer;display:flex;align-items:center;justify-content:center}
.xm-x:hover{color:var(--red)}
.xm-x:focus-visible,.xm-ok:focus-visible{outline:3px solid var(--text);outline-offset:2px}

.xm-gross{inset:0;width:100%;height:100%;max-width:none;max-height:none}
.xm-gross[open]{display:flex;align-items:center;justify-content:center}
.xm-gross::backdrop{background:rgba(34,42,58,.62)}
.xm-gross .xm-card{width:min(560px,90vw);max-height:94vh;border-radius:1.25rem;box-shadow:0 20px 60px rgba(20,26,40,.35);text-align:center}
.xm-gross .xm-scene{height:min(315px,48vh)}
.xm-gross .xm-text{padding:1.75rem 2.5rem 2rem}
.xm-gross .xm-h{font-size:2.25rem;margin-bottom:.6rem}
.xm-gross .xm-p{font-size:1.125rem;margin-bottom:1.4rem}
.xm-ok{font:700 1rem var(--font);background:var(--red);color:#fff;border:0;border-radius:5px;padding:.8rem 1.75rem;cursor:pointer}
.xm-ok:hover{background:var(--red-dark)}

.xm-klein{inset:auto 1rem var(--xm-unten,5.25rem) auto;z-index:998;width:min(420px,calc(100vw - 2rem));margin:0;border-radius:1rem;box-shadow:0 10px 34px rgba(20,26,40,.28)}
.xm-klein .xm-card{display:flex;align-items:stretch;min-height:112px}
.xm-klein .xm-scene{flex:0 0 33%}
.xm-klein .xm-scene svg{position:absolute;inset:0}
.xm-klein .xm-text{flex:1;padding:.7rem .75rem .7rem .9rem;align-self:center}
.xm-klein .xm-h{font-size:1.0625rem;margin-bottom:.3rem;padding-right:2rem;white-space:nowrap}
.xm-klein .xm-p{font-size:.875rem;line-height:1.35}
@media (min-width:600px){.xm-klein .xm-card{min-height:140px}.xm-klein .xm-h{font-size:1.25rem}.xm-klein .xm-p{font-size:1rem}}
.xm-klein .xm-x{top:.15rem;right:.15rem;background:none}
.xm-klein .xm-ok{display:none}

@media (prefers-reduced-motion:no-preference){
  .xm-gross .xm-card{animation:xm-auf .45s cubic-bezier(.2,.7,.2,1) both}
  .xm-klein{animation:xm-hoch .5s cubic-bezier(.2,.7,.2,1) both}
  .xm-arm{transform-origin:289px 199px;animation:xm-wink 3.6s ease-in-out infinite}
  .xm-kopf{transform-origin:240px 176px;animation:xm-kopf 3.6s ease-in-out infinite}
  .xm-zipfel{transform-origin:262px 72px;animation:xm-zipfel 3.6s ease-in-out infinite}
  .xm-augen{transform-origin:240px 126px;animation:xm-blinzeln 4.4s linear infinite}
  .xm-rumpf{transform-origin:240px 270px;animation:xm-atmen 3.6s ease-in-out infinite}
}
@keyframes xm-auf{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@keyframes xm-hoch{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
@keyframes xm-wink{0%,55%,100%{transform:rotate(0)}8%{transform:rotate(-9deg)}18%{transform:rotate(13deg)}28%{transform:rotate(-9deg)}38%{transform:rotate(13deg)}48%{transform:rotate(-4deg)}}
@keyframes xm-kopf{0%,60%,100%{transform:rotate(0)}25%{transform:rotate(3.5deg)}}
@keyframes xm-zipfel{0%,100%{transform:rotate(0)}22%{transform:rotate(-7deg)}45%{transform:rotate(5deg)}70%{transform:rotate(-2deg)}}
@keyframes xm-blinzeln{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(.08)}}
@keyframes xm-atmen{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.012)}}
`;

  /* Zeichnung im Stil der Seitenbilder: dünne dunkle Kontur, flache Farben, Rot als Akzent */
  var svg=`
<svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMax slice" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  <path d="M0 176C70 138 130 150 190 164S340 132 480 168V270H0Z" fill="#dde6f0"/>
  <g stroke="#5d6675" stroke-width="1.4">
    <path d="M22 214V160L58 124L94 160V214Z" fill="#f6f1ea"/>
    <path d="M22 186H94M40 186V214M76 186V214M22 160H94M40 160L58 142L76 160M58 124V160M40 186L22 164M76 186L94 164" fill="none" stroke="#7b6a60" stroke-width="2.4"/>
    <path d="M50 168H66V182H50Z" fill="#ffe3a3"/><path d="M51 194H65V214H51Z" fill="#c61824"/>
    <path d="M14 165L58 119L102 165C98 169 94 164 90 160L58 131L27 161C22 166 18 169 14 165Z" fill="#fff"/>
    <path d="M388 216V158H456V216Z" fill="#f2f0f1"/>
    <path d="M399 170H415V186H399ZM429 170H445V186H429Z" fill="#ffe3a3"/><path d="M414 194H430V216H414Z" fill="#8d97a6"/>
    <path d="M380 160L398 128H446L464 160C458 166 452 160 446 162S432 165 424 161S408 165 400 162S386 166 380 160Z" fill="#fff"/>
  </g>
  <g stroke="#4d5f56" stroke-width="1.4">
    <path d="M124 224L142 190H132L148 164H140L154 138L168 164H160L176 190H166L184 224Z" fill="#8ea596"/>
    <path d="M154 138L163 155C158 160 156 154 153 158S147 159 145 155ZM148 164L160 164L170 181C164 186 160 179 155 184S143 185 138 181Z" fill="#fff" stroke="none"/>
    <path d="M326 222L340 194H332L345 172H339L350 150L361 172H355L368 194H360L374 222Z" fill="#9db1a4"/>
    <path d="M350 150L358 165C354 169 352 164 349 167S343 168 342 165Z" fill="#fff" stroke="none"/>
  </g>
  <path d="M0 212C60 196 120 214 180 216S360 200 480 214V270H0Z" fill="#eef3f8"/>
  <g stroke="#2d2f38" stroke-width="1.5">
    <g class="xm-arm">
      <path d="M272 184C288 176 306 172 318 152L346 166C338 196 316 216 290 220Z" fill="#c61824"/>
      <path d="M325 140C321 124 325 108 336 105C342 103 346 107 346 113L347 124C350 116 358 114 361 119C364 124 359 131 355 137L350 151Z" fill="#59636f"/>
      <path d="M317 141C321 135 327 136 331 139L352 149C357 152 358 158 354 163C351 168 345 168 341 166L320 156C314 153 313 147 317 141Z" fill="#fff"/>
    </g>
    <g class="xm-rumpf">
      <path d="M170 276C168 220 188 176 240 176S312 220 310 276Z" fill="#c61824"/>
      <path d="M294 276C296 240 288 208 272 190C300 204 312 236 310 276Z" fill="#a01420" stroke="none"/>
      <path d="M230 200H250V276H230Z" fill="#fff"/>
      <path d="M170 248H310V262H170Z" fill="#383b45"/>
      <path d="M226 244H254V266H226Z" fill="#f1c75b"/><path d="M233 250H247V260H233Z" fill="#383b45"/>
    </g>
    <path d="M196 188C174 194 160 214 158 240L184 250C190 240 200 232 208 226Z" fill="#c61824" stroke="none"/><path d="M196 188C174 194 160 214 158 240" fill="none"/>
    <g transform="rotate(-9 176 232)">
      <path d="M138 212H206V256H138Z" fill="#fff" stroke="#c61824" stroke-width="2"/>
      <path d="M139 213L172 238L205 213" fill="none" stroke="#c61824" stroke-width="1.7"/>
    </g>
    <path d="M176 262C166 262 162 254 166 246C170 240 180 238 188 241C196 244 198 252 194 258C190 263 184 263 176 262Z" fill="#59636f"/>
    <path d="M190 234C198 234 204 242 203 252C202 260 194 262 190 258C187 254 189 250 188 245S184 236 190 234Z" fill="#59636f"/>
    <g class="xm-kopf">
      <g class="xm-zipfel">
        <path d="M222 62C250 34 292 44 309 88L296 95C286 82 276 82 266 96Z" fill="#a01420"/>
        <circle cx="304" cy="98" r="12" fill="#fff"/>
      </g>
      <path d="M198 106C198 70 218 52 244 52C268 53 282 76 282 106Z" fill="#c61824"/>
      <path d="M200 112H280V140C280 166 262 178 240 178S200 166 200 140Z" fill="#f7d5c0"/>
      <ellipse cx="213" cy="142" rx="8" ry="5.5" fill="#efa99b" stroke="none"/>
      <ellipse cx="267" cy="142" rx="8" ry="5.5" fill="#efa99b" stroke="none"/>
      <path d="M196 124C186 142 184 168 196 184C198 196 210 202 218 200C223 210 230 213 235 211C238 216 243 216 246 211C252 213 260 210 264 202C276 202 284 192 284 183C296 168 294 142 284 124C280 136 276 148 264 152C252 148 228 148 216 152C204 148 200 136 196 124Z" fill="#fff"/>
      <path d="M228 163C234 172 246 172 252 163Z" fill="#a34a45" stroke-width="1.6"/>
      <path d="M240 150C232 144 220 146 212 153C208 157 203 157 200 154C202 166 218 170 228 165C234 162 238 158 240 154C242 158 246 162 252 165C262 170 278 166 280 154C277 157 272 157 268 153C260 146 248 144 240 150Z" fill="#fff"/>
      <ellipse cx="240" cy="144" rx="8.5" ry="7" fill="#efa99b"/>
      <g class="xm-augen" stroke="none" fill="#2d2f38"><ellipse cx="225" cy="129" rx="3.4" ry="4.4"/><ellipse cx="255" cy="129" rx="3.4" ry="4.4"/></g>
      <path d="M216 121C220 116 227 116 231 119M249 119C253 116 260 116 264 121" fill="none" stroke="#fff" stroke-width="5"/>
      <path d="M194 98C204 90 218 88 240 88S276 90 286 98C293 104 291 115 283 116C270 111 256 110 240 110S210 111 197 116C189 115 187 104 194 98Z" fill="#fff"/>
    </g>
  </g>
  <path d="M0 262C60 250 110 262 170 262S300 256 360 260S440 254 480 258V300H0Z" fill="#fff"/>
</svg>`;

  function schnee(canvas,anzahl,gross){
    var c=canvas.getContext('2d'),b,h,dpr=Math.min(window.devicePixelRatio||1,2),flocken=[],id,vorher;
    function masse(){b=canvas.clientWidth;h=canvas.clientHeight;canvas.width=b*dpr;canvas.height=h*dpr;c.setTransform(dpr,0,0,dpr,0,0)}
    masse();
    for(var i=0;i<anzahl;i++){
      var t=Math.random();
      flocken.push({x:Math.random()*b,y:Math.random()*h,r:(1+t*2.2)*gross,v:(16+t*34)*gross,p:Math.random()*6.28,s:6+Math.random()*12,a:.55+t*.4});
    }
    function malen(zeit){
      var dt=vorher===undefined?0:Math.min((zeit-vorher)/1000,.05);vorher=zeit;
      c.clearRect(0,0,b,h);c.fillStyle='#fff';
      flocken.forEach(function(f){
        f.y+=f.v*dt;f.p+=dt*.9;
        if(f.y>h+5){f.y=-5;f.x=Math.random()*b}
        c.globalAlpha=f.a;c.beginPath();c.arc(f.x+Math.sin(f.p)*f.s,f.y,f.r,0,6.29);c.fill();
      });
      if(!ruhig)id=requestAnimationFrame(malen);
    }
    window.addEventListener('resize',masse);
    id=requestAnimationFrame(malen);
    return function(){cancelAnimationFrame(id);window.removeEventListener('resize',masse)};
  }

  function zeigen(){
    var gross=window.matchMedia('(min-width:1001px)').matches;
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var d=document.createElement('dialog');
    d.className='xm '+(gross?'xm-gross':'xm-klein');
    d.setAttribute('aria-labelledby','xm-h');
    d.innerHTML=(gross?'<canvas class="xm-sky"></canvas>':'')+
      '<div class="xm-card" tabindex="-1" autofocus><button type="button" class="xm-x" aria-label="Weihnachtsgruß schließen"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>'+
      '<div class="xm-scene">'+svg+'<canvas></canvas></div>'+
      '<div class="xm-text"><p class="xm-h" id="xm-h">Frohe Weihnachten</p>'+
      '<p class="xm-p">und einen guten&nbsp;Start ins&nbsp;neue&nbsp;Jahr'+(gross?'<br>':' ')+'wünscht Ihnen&nbsp;TE&nbsp;Printline.</p>'+
      '<button type="button" class="xm-ok">Weiter zur Seite</button></div></div>';
    document.body.appendChild(d);
    if(gross){d.showModal();spurNachVorn()}
    else{
      /* über der Anrufleiste am unteren Rand */
      var leiste=document.querySelector('.sticky-call');
      if(leiste)d.style.setProperty('--xm-unten',leiste.offsetHeight+12+'px');
      var fokus=document.activeElement;d.show();if(fokus&&fokus.focus)fokus.focus({preventScroll:true});if(d.contains(document.activeElement))document.activeElement.blur()}
    var stopps=[schnee(d.querySelector('.xm-scene canvas'),gross?45:22,gross?1:.8)];
    if(gross)stopps.push(schnee(d.querySelector('.xm-sky'),110,1.3));
    d.addEventListener('click',function(e){
      if(e.target===d||e.target.closest('.xm-x,.xm-ok'))d.close();
    });
    d.addEventListener('close',function(){stopps.forEach(function(f){f()});d.remove();st.remove()});
  }

  /* Schneeflocken, die der Mauszeiger beim Bewegen verliert.
     Gibt eine Funktion zurück, die die Flocken wieder über das Weihnachtsfenster legt. */
  function mausSchnee(){
    var canvas,c,b,h,flocken=[],laeuft=false,vorher,lx,ly,weg=0;
    function masse(){
      var dpr=Math.min(window.devicePixelRatio||1,2);
      b=window.innerWidth;h=window.innerHeight;
      canvas.width=b*dpr;canvas.height=h*dpr;c.setTransform(dpr,0,0,dpr,0,0);
    }
    function nachVorn(){
      if(!canvas||!canvas.showPopover)return;
      if(canvas.matches(':popover-open'))canvas.hidePopover();
      canvas.showPopover();
    }
    function anlegen(){
      canvas=document.createElement('canvas');
      canvas.setAttribute('aria-hidden','true');
      canvas.setAttribute('popover','manual');
      canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:none;pointer-events:none;z-index:999';
      document.body.appendChild(canvas);
      c=canvas.getContext('2d');masse();nachVorn();
      window.addEventListener('resize',masse);
    }
    function stern(r){
      c.beginPath();
      for(var i=0;i<6;i++){
        var w=i*Math.PI/3,x=Math.cos(w),y=Math.sin(w);
        c.moveTo(0,0);c.lineTo(x*r,y*r);
        [-.6,.6].forEach(function(k){
          c.moveTo(x*r*.55,y*r*.55);
          c.lineTo(x*r*.55+Math.cos(w+k)*r*.36,y*r*.55+Math.sin(w+k)*r*.36);
        });
      }
    }
    function malen(zeit){
      var dt=vorher===undefined?0:Math.min((zeit-vorher)/1000,.05);vorher=zeit;
      c.clearRect(0,0,b,h);c.lineCap='round';
      flocken=flocken.filter(function(f){return(f.alter+=dt)<f.dauer&&f.y<h+12});
      flocken.forEach(function(f){
        f.y+=f.v*dt;f.x+=(f.vx+Math.sin(f.alter*2.4+f.p)*14)*dt;f.w+=f.dreh*dt;
        c.save();c.translate(f.x,f.y);c.rotate(f.w);
        c.globalAlpha=Math.min(1,(1-f.alter/f.dauer)*1.8);
        stern(f.r);
        /* weißer Rand, damit die Flocke auf Weiß und auf Rot zu sehen ist */
        c.strokeStyle='#fff';c.lineWidth=3.2;c.stroke();
        c.strokeStyle='#6fa9cb';c.lineWidth=1.3;c.stroke();
        c.restore();
      });
      if(flocken.length)requestAnimationFrame(malen);
      else{laeuft=false;vorher=undefined}
    }
    window.addEventListener('pointermove',function(e){
      if(e.pointerType!=='mouse')return;
      if(lx!==undefined)weg+=Math.hypot(e.clientX-lx,e.clientY-ly);
      lx=e.clientX;ly=e.clientY;
      if(weg<26||flocken.length>=60)return;
      weg=0;
      if(!canvas)anlegen();
      flocken.push({x:lx+Math.random()*14-7,y:ly+10,r:4+Math.random()*5,v:45+Math.random()*45,vx:Math.random()*24-12,
        w:Math.random()*6.28,dreh:Math.random()*2-1,p:Math.random()*6.28,alter:0,dauer:1.3+Math.random()*.9});
      if(!laeuft){laeuft=true;requestAnimationFrame(malen)}
    },{passive:true});
    return nachVorn;
  }

  /* erst nach dem vollständigen Laden, damit die Seite nicht langsamer wird */
  function start(){setTimeout(zeigen,1200)}
  if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
