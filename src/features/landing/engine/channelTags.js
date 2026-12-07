/* Ported from the original index.html. */
import { initBinaryTexture } from './binaryTexture';
import { initPlatformSection } from './platformSection';
import { initScrollSequences } from './scrollSequences';
import { shiftContent } from '../sections/Shift/content';

export function initChannelTags({ svg, NS, clamp, scope }) {
  const { requestAnimationFrame, setTimeout } = scope;
  /* ---------- channel tags: slide in on scroll, as one stacked group ---------- */
  (function(){
    var col=document.getElementById('Frame 1000003672'), spine=document.getElementById('Line 315_3');
    // the 2nd Shift block's column was cut off at the top: drop it down so the first tag sits fully in view
    if(col){col.removeAttribute('clip-path');if(!col.getAttribute('transform'))col.setAttribute('transform','translate(0 70)')}
    if(spine&&!spine.getAttribute('transform'))spine.setAttribute('transform','translate(0 70)');
    // the first tag in that column was empty: give it the EMAIL icon + label
    var src=document.getElementById('Frame 1000003603_3'), box=document.getElementById('Frame 1000003675');
    if(src&&box){var c=src.cloneNode(true);c.removeAttribute('id');[].forEach.call(c.querySelectorAll('[id]'),function(n){n.removeAttribute('id')});
      [c].concat([].slice.call(c.querySelectorAll('[clip-path]'))).forEach(function(n){n.removeAttribute('clip-path')});
      c.setAttribute('transform','translate(9 582)');box.appendChild(c)}
    var ln=document.getElementById('Line 310_2');if(ln){var l2=ln.cloneNode(true);l2.removeAttribute('id');l2.setAttribute('data-tagline','1');l2.setAttribute('transform','translate(0 -88)');ln.parentNode.appendChild(l2)}
    // one stack only: drop the lone EMAIL tag in the first Shift block (it now lives in the stack)
    var lone=document.getElementById('Frame 1000003673'); if(lone)lone.style.display='none';
    // add VOICE, SMS, QR CODE under BRAND, built from the BRAND tag
    var brand=document.getElementById('Frame 1000003676'), extra=[];
    var ICONS={
      voice:'<rect x="9.5" y="1" width="9" height="15" rx="4.5"/><path d="M4 12a10 10 0 0 0 20 0M14 22v3M9 25h10"/>',
      sms:'<path d="M2 3h24v16H11l-6 5v-5H2z"/><path d="M8 11h.01M14 11h.01M20 11h.01" stroke-width="2.6" stroke-linecap="round"/>',
      qr:'<rect x="2" y="1" width="9" height="9" rx="1"/><rect x="17" y="1" width="9" height="9" rx="1"/><rect x="2" y="15" width="9" height="9" rx="1"/><rect x="5" y="4" width="3" height="3" fill="#C7FF00" stroke="none"/><rect x="20" y="4" width="3" height="3" fill="#C7FF00" stroke="none"/><rect x="5" y="18" width="3" height="3" fill="#C7FF00" stroke="none"/><rect x="17" y="15" width="3.2" height="3.2" fill="#C7FF00" stroke="none"/><rect x="22.8" y="15" width="3.2" height="3.2" fill="#C7FF00" stroke="none"/><rect x="20" y="18" width="3.2" height="3.2" fill="#C7FF00" stroke="none"/><rect x="17" y="20.8" width="3.2" height="3.2" fill="#C7FF00" stroke="none"/><rect x="22.8" y="20.8" width="3.2" height="3.2" fill="#C7FF00" stroke="none"/>'
    };
    [['voice','VOICE'],['sms','SMS'],['qr','QR CODE']].forEach(function(d,k){
      if(!brand)return;
      var c=brand.cloneNode(true);
      [].forEach.call(c.querySelectorAll('[id]'),function(n){var id=n.id;n.removeAttribute('id');n.setAttribute('data-was',id)});c.removeAttribute('id');
      var wrapG=document.createElementNS(NS,'g');wrapG.setAttribute('transform','translate(0 '+(88*(k+1))+')');wrapG.appendChild(c);
      var ic=c.querySelector('[data-was="image 385 [Vectorized]"]'); ic.innerHTML='';
      var g=document.createElementNS(NS,'g');g.setAttribute('transform','translate(1496.5 2785)');g.setAttribute('fill','none');g.setAttribute('stroke','#C7FF00');g.setAttribute('stroke-width','1.6');g.setAttribute('stroke-linejoin','round');g.innerHTML=ICONS[d[0]];ic.appendChild(g);
      var old=c.querySelector('[data-was="Brand"]'), t=document.createElementNS(NS,'text');
      t.setAttribute('x','1542');t.setAttribute('y','2801.2');t.setAttribute('fill','white');
      t.setAttribute('style','font-family:Nohemi,"Funnel Display",sans-serif;font-size:15.4px;letter-spacing:2.1px');
      t.textContent=d[1];old.parentNode.replaceChild(t,old);
      brand.parentNode.appendChild(wrapG);extra.push(c);
      c._label=t;
    });
    // widen each new box to fit its label once the font has loaded
    function fit(){extra.forEach(function(c){var w=c._label.getBBox();var end=w.x+w.width+19;
      [].forEach.call(c.querySelectorAll('rect'),function(r){var x=+r.getAttribute('x');if(x>=1477&&x<=1480)r.setAttribute('width',Math.max(100,end-x-(x-1478)))})})}
    // tidy the stack: same box width, icons and labels on one left edge, everything centred in its box, spine from first to last dot
    var NSL='http://www.w3.org/2000/svg';
    function layout(){
      var roots=['Frame 1000003675','Frame 1000003674','Frame 1000003672_2','Frame 1000003676'].map(function(id){return document.getElementById(id)}).filter(Boolean).concat(extra);
      if(!roots.length)return;
      var info=roots.map(function(root){
        var rects=[].filter.call(root.querySelectorAll('rect'),function(r){var x=+r.getAttribute('x');return x>=1477&&x<=1480&&+r.getAttribute('width')>60});
        if(!rects.length)return null;
        var box=rects[0].getBoundingClientRect();
        var leaves=[].filter.call(root.querySelectorAll('path,text,rect,circle,line,polyline'),function(n){
          if(rects.indexOf(n)>=0||n.closest('defs'))return false;var r=n.getBoundingClientRect();return r.width+r.height>0&&r.left>=box.left-1});
        var label=leaves.filter(function(n){var f=(n.getAttribute('fill')||'').toLowerCase();return f==='white'||f==='#fff'||f==='#ffffff'});
        var icon=leaves.filter(function(n){return label.indexOf(n)<0});
        function uni(a){var L=1e9,T=1e9,R=-1e9,B=-1e9;a.forEach(function(n){var r=n.getBoundingClientRect();L=Math.min(L,r.left);T=Math.min(T,r.top);R=Math.max(R,r.right);B=Math.max(B,r.bottom)});return {l:L,t:T,r:R,b:B}}
        return {rects:rects,box:box,label:label,icon:icon,lb:uni(label),ib:uni(icon),dot:[].filter.call(root.querySelectorAll('rect'),function(r){return (r.getAttribute('fill')||'').toUpperCase()==='#C7FF00'&&+r.getAttribute('width')<12})[0]};
      }).filter(Boolean);
      if(!info.length)return;
      var s=info[0].box.width/(+info[0].rects[0].getAttribute('width'));   // screen px per design unit
      var ICON_W=30, GAP=16, PADL=18, PADR=22;
      var maxLabel=Math.max.apply(null,info.map(function(i){return (i.lb.r-i.lb.l)/s}));
      var W=Math.round(PADL+ICON_W+GAP+maxLabel+PADR);
      info.forEach(function(i){
        i.rects.forEach(function(r,k){r.setAttribute('width',k===0?W:W-1.5)});
        // widen the glow filter region so the wider box isn't clipped
        var fg=i.rects[0].parentNode, fid=(fg.getAttribute('filter')||'').replace(/^url\(#|\)$/g,''), fe=fid&&document.getElementById(fid);
        if(fe&&!fe._wide){fe._wide=1;fe.setAttribute('width',String(+fe.getAttribute('width')+160))}
        // glass material from glassmorph_txtbox.svg
        (function(){
          var defs=svg.querySelector('defs'), k='gm'+Math.random().toString(36).slice(2,8);
          function el(t,a,kids){var e=document.createElementNS(NSL,t);for(var n in a)e.setAttribute(n,a[n]);(kids||[]).forEach(function(c){e.appendChild(c)});return e}
          var r0=i.rects[0], r1=i.rects[1], x=+r0.getAttribute('x'), y=+r0.getAttribute('y'), h=+r0.getAttribute('height')||56;
          defs.appendChild(el('linearGradient',{id:k+'f',x1:0,y1:0,x2:1,y2:0},[el('stop',{'stop-color':'#191919','stop-opacity':'0.8'}),el('stop',{offset:'1','stop-color':'#262E2B','stop-opacity':'0'})]));
          defs.appendChild(el('linearGradient',{id:k+'s',gradientUnits:'userSpaceOnUse',x1:x+4.75,y1:y+6.27*h/56,x2:x+57.7,y2:y+17.09*h/56},[el('stop',{'stop-color':'#C7FF00'}),el('stop',{offset:'1','stop-color':'white','stop-opacity':'0'})]));
          var f=el('filter',{id:k+'d',x:'-60%',y:'-90%',width:'220%',height:'280%','color-interpolation-filters':'sRGB'},[
            el('feFlood',{'flood-opacity':'0',result:'B'}),el('feColorMatrix',{'in':'SourceAlpha',type:'matrix',values:'0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0',result:'A'}),
            el('feOffset',{}),el('feGaussianBlur',{stdDeviation:'22'}),el('feComposite',{in2:'A',operator:'out'}),
            el('feColorMatrix',{type:'matrix',values:'0 0 0 0 0.166065 0 0 0 0 0.212797 0 0 0 0 0 0 0 0 1 0'}),
            el('feBlend',{mode:'normal',in2:'B',result:'S'}),el('feBlend',{mode:'normal','in':'SourceGraphic',in2:'S'})]);
          defs.appendChild(f);
          r0.setAttribute('rx','8');r0.setAttribute('fill','url(#'+k+'f)');r0.setAttribute('fill-opacity','0.2');r0.removeAttribute('stroke');
          r1.setAttribute('x',x+0.75);r1.setAttribute('y',y+0.75);r1.setAttribute('height',h-1.5);r1.setAttribute('rx','7.25');r1.setAttribute('fill','none');r1.setAttribute('stroke','url(#'+k+'s)');r1.setAttribute('stroke-width','1.5');
          r0.parentNode.setAttribute('filter','url(#'+k+'d)');
          // connector dot
          if(i.dot){var dx=+i.dot.getAttribute('x'),dy=+i.dot.getAttribute('y');
            defs.appendChild(el('linearGradient',{id:k+'p',gradientUnits:'userSpaceOnUse',x1:dx+11.42,y1:dy+5.42,x2:dx-0.58,y2:dy+5.42},[el('stop',{'stop-color':'white'}),el('stop',{offset:'1','stop-color':'#C7FF00'})]));
            defs.appendChild(el('filter',{id:k+'g',x:'-80%',y:'-80%',width:'260%',height:'260%','color-interpolation-filters':'sRGB'},[
              el('feFlood',{'flood-opacity':'0',result:'B'}),el('feColorMatrix',{'in':'SourceAlpha',type:'matrix',values:'0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0',result:'A'}),
              el('feOffset',{dy:'-0.46'}),el('feGaussianBlur',{stdDeviation:'3.08772'}),el('feComposite',{in2:'A',operator:'out'}),
              el('feColorMatrix',{type:'matrix',values:'0 0 0 0 0.846656 0 0 0 0 1 0 0 0 0 0.301739 0 0 0 1 0'}),
              el('feBlend',{mode:'normal',in2:'B',result:'S'}),el('feBlend',{mode:'normal','in':'SourceGraphic',in2:'S'})]));
            i.dot.setAttribute('rx','2.50877');i.dot.setAttribute('ry','2.50877');i.dot.setAttribute('fill','#C7FF00');i.dot.setAttribute('stroke','url(#'+k+'p)');i.dot.setAttribute('stroke-width','1.15789');
            i.dot.parentNode.setAttribute('filter','url(#'+k+'g)');}
        })();
        var cy=(i.box.top+i.box.bottom)/2;
        function shift(nodes,bb,targetLeft){var dx=(targetLeft-bb.l)/s, dy=(cy-(bb.t+bb.b)/2)/s;
          nodes.forEach(function(n){var g=document.createElementNS(NSL,'g');g.setAttribute('transform','translate('+dx.toFixed(2)+' '+dy.toFixed(2)+')');n.parentNode.insertBefore(g,n);g.appendChild(n)})}
        var iconW=(i.ib.r-i.ib.l)/s;
        shift(i.icon,i.ib,i.box.left+(PADL+(ICON_W-iconW)/2)*s);
        shift(i.label,i.lb,i.box.left+(PADL+ICON_W+GAP)*s);
      });
      [].forEach.call(document.querySelectorAll('line[id^="Line 310"], line[data-tagline]'),function(l,n){
        var x1=+l.getAttribute('x1'),x2=+l.getAttribute('x2'),yy=+l.getAttribute('y1'),id='gml'+n;
        var g=document.createElementNS(NSL,'linearGradient');g.setAttribute('id',id);g.setAttribute('gradientUnits','userSpaceOnUse');g.setAttribute('x1',Math.min(x1,x2));g.setAttribute('x2',Math.max(x1,x2));g.setAttribute('y1',yy);g.setAttribute('y2',yy);
        g.innerHTML='<stop stop-color="white"/><stop offset="1" stop-color="#C7FF00"/>';svg.querySelector('defs').appendChild(g);l.setAttribute('stroke','url(#'+id+')')});
      // glassmorphism: a blurred, frosted pane behind each box (SVG can't blur what's behind it, so these are HTML panes kept in sync)
      var stageIn=document.querySelector('.stage-in'), pinL=stageIn&&stageIn.querySelector('svg');
      if(false&&stageIn&&pinL){
        var panes=info.map(function(i){var d=document.createElement('div');d.className='glass-pane';stageIn.insertBefore(d,pinL);return {d:d,r:i.rects[0],root:(function(n){while(n&&n!==svg&&!(n.style&&n.style.opacity!==''))n=n.parentNode;return n&&n!==svg?n:i.rects[0]})(i.rects[0])}});
        (function sync(){panes.forEach(function(p){var b=p.r.getBoundingClientRect(),o=+getComputedStyle(p.root).opacity;var sc=b.width/(+p.r.getAttribute('width'));
          p.d.style.cssText='left:'+b.left+'px;top:'+b.top+'px;width:'+b.width+'px;height:'+b.height+'px;border-radius:'+(8*sc)+'px;opacity:'+o});requestAnimationFrame(sync)})();
      }
      var sp=document.getElementById('Line 315_3');
      if(sp&&info[0].dot){var d0=info[0].dot.getBoundingClientRect(),d1=info[info.length-1].dot.getBoundingClientRect(),r=sp.getBoundingClientRect();
        var y1a=+sp.getAttribute('y1'),y2a=+sp.getAttribute('y2'),top=Math.min(y1a,y2a);
        var newTop=top+((d0.top+d0.bottom)/2-r.top)/s, newBot=top+((d1.top+d1.bottom)/2-r.top)/s;
        sp.setAttribute('y1',newTop.toFixed(1));sp.setAttribute('y2',newBot.toFixed(1))}
    }
    function buildHtmlTags(){
      var stageIn=document.querySelector('.stage-in'); if(!stageIn||document.getElementById('tagStack'))return;
      var roots=['Frame 1000003675','Frame 1000003674','Frame 1000003672_2','Frame 1000003676'].map(function(id){return document.getElementById(id)}).filter(Boolean).concat(extra);
      // which tags, in which order, with which labels: sections/Shift/content.ts
      var ICON_INDEX={email:0,identity:1,executives:2,brand:3,voice:4,sms:5,qr:6};
      var tags=shiftContent.tags.filter(function(t){return ICON_INDEX[t.icon]!=null});
      roots=tags.map(function(t){return roots[ICON_INDEX[t.icon]]}); var labels=tags.map(function(t){return t.label});
      var keep=roots.map(function(r,i){return r?i:-1}).filter(function(i){return i>=0}); roots=keep.map(function(i){return roots[i]}); labels=keep.map(function(i){return labels[i]});
      var page=svg, inv=page.getScreenCTM().inverse();
      var stack=document.createElement('div');stack.id='tagStack';
      roots.forEach(function(root,k){
        var t0=root.style.transform;root.style.transition='none';root.style.transform='none';
        var box=[].filter.call(root.querySelectorAll('rect'),function(r){return +r.getAttribute('width')>60})[0];
        var bl=box.getBoundingClientRect().left;
        var leaves=[].filter.call(root.querySelectorAll('path,rect,circle,line,polyline,text'),function(n){
          if(n.closest('defs')||n===box||n.closest('rect')===box)return false;var f=(n.getAttribute('fill')||'').toLowerCase();if(f==='white'||f==='#fff'||n.tagName==='text')return false;
          var r=n.getBoundingClientRect();return r.width+r.height>0&&r.left>bl+2&&r.width<60});
        var isv=document.createElementNS(NSL,'svg');isv.setAttribute('class','ico');var g=document.createElementNS(NSL,'g');isv.appendChild(g);
        leaves.forEach(function(n){var m=inv.multiply(n.getScreenCTM());var w=document.createElementNS(NSL,'g');w.setAttribute('transform','matrix('+[m.a,m.b,m.c,m.d,m.e,m.f].join(' ')+')');var c=n.cloneNode(true);c.removeAttribute('id');var cs=getComputedStyle(n);['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','fill-opacity','stroke-opacity','fill-rule'].forEach(function(a){var v=cs.getPropertyValue(a);if(v)c.style.setProperty(a,v)});w.appendChild(c);g.appendChild(w)});
        root.style.transform=t0;
        var row=document.createElement('div');row.className='row';
        row.innerHTML='<i class="dot"></i><i class="wire"></i><div class="card"></div>';
        var card=row.querySelector('.card');card.appendChild(isv);var lb=document.createElement('span');lb.className='lab';lb.textContent=labels[k]||'';card.appendChild(lb);
        stack.appendChild(row);
        isv._g=g;
      });
      stageIn.appendChild(stack);
      [].forEach.call(stack.querySelectorAll('svg.ico'),function(isv){var b=isv._g.getBBox();var pad=Math.max(b.width,b.height)*0.04,side=Math.max(b.width,b.height)+pad*2;
        isv.setAttribute('viewBox',[b.x+b.width/2-side/2,b.y+b.height/2-side/2,side,side].join(' '))});
      // hide the SVG version of the stack
      var colHide=document.getElementById('Frame 1000003672'); if(colHide)colHide.style.display='none';
      var rows=[].slice.call(stack.children);
      var spineEl=document.createElement('i');spineEl.className='spine';stack.insertBefore(spineEl,stack.firstChild);
      // p: 0..1 as you scroll; the line grows down behind the squares and each box switches on when the line reaches its square
      var tgtP=0,curP=0,isAbove=false,n=rows.length,drawn='';
      rows.forEach(function(r){r._d=r.querySelector('.dot');r._w=r.querySelector('.wire');r._c=r.querySelector('.card')});
      function cl(v){return v<0?0:v>1?1:v}
      function easeOut(v){return 1-Math.pow(1-v,3)}
      function back(v){var c=1.25;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)}
      window.__setChips=function(p,above){tgtP=p;isAbove=above};
      // everything here follows the scroll, eased, so the boxes come in as smoothly as you scroll
      (function tick(){
        curP+=(tgtP-curP)*0.09; if(Math.abs(tgtP-curP)<0.0005)curP=tgtP; window.__spineProg=curP; window.__tagsUp=isAbove;
        var state=curP+'|'+isAbove; if(state===drawn){requestAnimationFrame(tick);return} drawn=state;   // settled: nothing to redraw
        spineEl.style.transform='scaleY('+cl(curP).toFixed(4)+')';spineEl.style.opacity=isAbove?0:1;
        rows.forEach(function(r,k){var q=cl((curP-k/(n-1)+0.03)/0.2);
          var d=cl(q/0.35), w=cl((q-0.2)/0.3), c=cl((q-0.4)/0.6);
          r._d.style.opacity=d>0?1:0; r._d.style.transform='scale('+(d>0?back(d):0).toFixed(3)+')';
          r._w.style.transform='scaleX('+easeOut(w).toFixed(3)+')';
          var ce=easeOut(c); r._c.style.opacity=ce.toFixed(3); r._c.style.transform='translateY('+((1-ce)*18).toFixed(2)+'px)';
          r.classList.toggle('up',isAbove)});
        requestAnimationFrame(tick)})();
      var label=document.getElementById('Frame 1000003628');
      (function place(){var sc=svg.getBoundingClientRect().width/1920, lr=label&&label.getBoundingClientRect(), sr=stageIn.getBoundingClientRect(), pr=svg.getBoundingClientRect();
        // the 7 boxes must end above the podium (about 60% down the window), so they shrink a little on short/wide windows
        var top=lr?(lr.top-sr.top):0, u=Math.max(sc*0.55,Math.min(sc,(window.innerHeight*0.5-top)/444));
        stack.style.setProperty('--u',u+'px');
        stack.style.left=(pr.left-sr.left+1435*sc)+'px'; stack.style.top=top+'px'; window.__spineX=pr.left-sr.left+1435*sc+5.42*u; var nr=stack.querySelectorAll('.row').length||6; window.__spineEnd=top+(32+(nr-1)*76)*u; window.__spineTop=top; window.__spineU=u; window.__spineRows=nr;
        requestAnimationFrame(place)})();
    }
    initPlatformSection({ svg });
    initBinaryTexture({ svg, scope });
    initScrollSequences({ svg, scope });
    // nav bar: the thin light outline from the design/PDF (lost in the SVG export)
    (function(){var f=document.getElementById('Frame 1000003601');if(!f)return;var r=document.createElementNS('http://www.w3.org/2000/svg','rect');
      [['x',32.5],['y',25.5],['width',1851],['height',82],['rx',15.5],['fill','none'],['stroke','#fff'],['stroke-opacity','0.16']].forEach(function(a){r.setAttribute(a[0],a[1])});
      f.insertBefore(r,f.children[1]||null)})();
    var laidOut=false;function doLayout(){if(laidOut)return;laidOut=true;layout();if(window.__alignTags)window.__alignTags();buildHtmlTags();
      // until everything is set up, a plain dark cover hides the raw design of the Shift area (stops the boxes flashing while the page loads)
      requestAnimationFrame(function(){requestAnimationFrame(function(){var c=document.getElementById('preCover');if(c){c.style.opacity=0;setTimeout(function(){c.remove()},450)}})})}
    setTimeout(doLayout,2500);
    window.__tagsLaidOut=function(){return laidOut};
    var spineX=document.getElementById('Line 315_3'); if(spineX)spineX.style.display='none';
    if(document.fonts&&document.fonts.load)document.fonts.load('15px Nohemi').then(function(){setTimeout(doLayout,50)});else setTimeout(doLayout,300);
    if(spine){var y1=+spine.getAttribute('y1'),y2=+spine.getAttribute('y2');if(y1>y2)spine.setAttribute('y1',y1+88*3);else spine.setAttribute('y2',y2+88*3)}
    var groups=[[],['Frame 1000003675','Frame 1000003674','Frame 1000003672_2','Frame 1000003676']];
    var sets=groups.map(function(ids){
      var els=ids.map(function(id){return document.getElementById(id)}).filter(Boolean);
      if(ids.length&&ids[ids.length-1]==='Frame 1000003676')els=els.concat(extra);
      els.forEach(function(el,i){el.style.transformBox='fill-box';el.style.transition='opacity .55s ease '+(i*0.09)+'s, transform .7s cubic-bezier(.2,.8,.2,1) '+(i*0.09)+'s';el.style.opacity=0;el.style.transform='translateY(60px)'});
      return {els:els,on:false,manual:ids.length>0&&ids[ids.length-1]==='Frame 1000003676'};
    });
    function chips(){
      var H=window.innerHeight;
      sets.forEach(function(st){
        if(!st.els.length||st.manual)return;
        var top=Math.min.apply(null,st.els.map(function(e){return e.getBoundingClientRect().top}));
        var on=top<H*0.82;
        if(on!==st.on){st.on=on;st.els.forEach(function(el){el.style.opacity=on?1:0;el.style.transform=on?'none':'translateX(60px)'})}
      });
    }
    scope.listen('scroll',function(){requestAnimationFrame(chips)},{passive:true});
    window.__setChips=function(on,above){sets.forEach(function(st){if(!st.manual||st.on===on)return;st.on=on;st.els.forEach(function(el){el.style.opacity=on?1:0;el.style.transform=on?'none':(above?'translateY(-60px)':'translateY(60px)')})})};
    scope.listen('resize',chips);chips();
  })();
}
