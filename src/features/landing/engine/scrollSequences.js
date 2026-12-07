/* Ported from the original index.html. */
import { typewriter } from './typewriter';

export function initScrollSequences({ svg, scope }) {
  const { requestAnimationFrame, setTimeout } = scope;
    // scroll-built pieces further down: first the small cube, then its line, then the content (or line -> cube -> content)
    (function(){
      function el(id){return document.getElementById(id)}
      function clamp(v){return v<0?0:v>1?1:v}
      function ph(p,a,b){return clamp((p-a)/(b-a))}
      function ease(v){return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2}
      function back(v){var c=1.25;v=clamp(v);return v===0?0:1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)}   // springy pop
      // a faint copy of a line that sits underneath; the bright line then runs over it
      function ghost(n){if(!n)return null;var g=n.cloneNode(false);g.removeAttribute('id');g.style.cssText='';g.setAttribute('stroke-opacity','0.22');var L=Math.hypot(+n.getAttribute('x2')-+n.getAttribute('x1'),+n.getAttribute('y2')-+n.getAttribute('y1'));g.style.strokeDasharray=L;g.style.strokeDashoffset=L;n.parentNode.insertBefore(g,n);return [g,L]}
      function wipe(n,v,dir){if(!n)return;var k=((1-ease(v))*100).toFixed(1);n.style.opacity=v>0?1:0;n.style.transform='none';n.style.clipPath=v>=1?'none':(dir==='d'?'inset(0 0 '+k+'% 0)':'inset(0 '+k+'% 0 0)')}   // gentle in-and-out
      function cube(n){if(!n)return null;n.style.transformBox='fill-box';n.style.transformOrigin='50% 50%';return n}
      function line(n,x1,y1,x2,y2){if(!n)return null;n.setAttribute('x1',x1);n.setAttribute('y1',y1);n.setAttribute('x2',x2);n.setAttribute('y2',y2);var L=Math.hypot(x2-x1,y2-y1);n.style.strokeDasharray=L;n.style.strokeDashoffset=L;return [n,L]}
      var seqs=[];
      // +41% box: cube -> line -> box
      var statBox=el('Frame 1000003588_n')||el('Frame 1000003588_6');
      // +41%: green line runs in from the left, the tiny pixel lights as it passes, the lime cube pops, the short line, the glass box opens, then the text types itself
      (function(){
        var NS='http://www.w3.org/2000/svg', gl=line(el('Line 471'),0,5632.5,146,5632.5), mc=cube(el('Rectangle 511_n')), sl=line(el('Line 310_n'),333,5632.5,365,5632.5);
        var box=statBox, frost=el('frostStat'), txt=el('Frame 1000003603_4_n'), defs=svg.querySelector('defs');
        // tiny pixel on the line (was baked into the photo, now its own piece so it can light up)
        var pf=document.createElementNS(NS,'filter');pf.id='pixGlow';pf.setAttribute('x','-3');pf.setAttribute('y','-3');pf.setAttribute('width','7');pf.setAttribute('height','7');
        pf.innerHTML='<feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="b"/><feFlood flood-color="#C6FF01" flood-opacity=".75"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>';defs.appendChild(pf);
        var px=document.createElementNS(NS,'rect');[['x',73],['y',5628],['width',9],['height',9],['rx',1.5],['fill','#EFFFB8'],['filter','url(#pixGlow)']].forEach(function(a){px.setAttribute(a[0],a[1])});
        px.style.transformBox='fill-box';px.style.transformOrigin='50% 50%';px.style.opacity=0;el('Line 471').parentNode.insertBefore(px,el('Line 471').nextSibling);
        // typewriter: each glyph shape is uncovered in reading order, with a lime caret
        var steps=[],cp=null,lines=[],caret=null;
        if(txt){
          var boxes=[];[].forEach.call(txt.querySelectorAll('path'),function(pp){(pp.getAttribute('d')||'').split(/(?=M)/).forEach(function(seg){if(!seg.trim())return;var t=document.createElementNS(NS,'path');t.setAttribute('d',seg);txt.appendChild(t);var b=t.getBBox();txt.removeChild(t);if(b.width*b.height>0)boxes.push(b)})});
          boxes.sort(function(a,b){return (a.y+a.height/2)-(b.y+b.height/2)});
          boxes.forEach(function(b){var cy=b.y+b.height/2,L=lines[lines.length-1];if(L&&cy<L.y1+2&&cy>L.y0-2){L.bs.push(b);L.y0=Math.min(L.y0,b.y);L.y1=Math.max(L.y1,b.y+b.height);L.x0=Math.min(L.x0,b.x)}else lines.push({bs:[b],y0:b.y,y1:b.y+b.height,x0:b.x})});
          // the dots of i, tops of f etc. belong to their own line: merge lines that overlap up and down
          for(var q2=lines.length-1;q2>0;q2--){var A=lines[q2-1],B=lines[q2];if(B.y0<A.y1-1&&A.y0<B.y1-1){A.bs=A.bs.concat(B.bs);A.y0=Math.min(A.y0,B.y0);A.y1=Math.max(A.y1,B.y1);A.x0=Math.min(A.x0,B.x0);lines.splice(q2,1)}}
          cp=document.createElementNS(NS,'clipPath');cp.id='typeClip';
          lines.forEach(function(L,li){L.bs.sort(function(a,b){return a.x-b.x});var ends=[];L.bs.forEach(function(b){var r=b.x+b.width;if(ends.length&&b.x<ends[ends.length-1]-0.5)ends[ends.length-1]=Math.max(ends[ends.length-1],r);else ends.push(r)});
            L.r=document.createElementNS(NS,'rect');[['x',L.x0-3],['y',L.y0-4],['height',L.y1-L.y0+8],['width',0]].forEach(function(a){L.r.setAttribute(a[0],a[1])});cp.appendChild(L.r);
            ends.forEach(function(e){steps.push([li,e])})});
          defs.appendChild(cp);txt.setAttribute('clip-path','url(#typeClip)');
          caret=document.createElementNS(NS,'rect');[['width',2],['fill','#C6FF01']].forEach(function(a){caret.setAttribute(a[0],a[1])});caret.style.opacity=0;txt.parentNode.appendChild(caret);
        }
        // the stat's copy is HTML now (sections/Platform): it types itself the same way
        var htmlType=typewriter(document.querySelector('[data-typer="platform-stat"]'));
        var lastN=-1;
        function type(v){htmlType(v);if(!cp)return;var n=Math.round(clamp(v)*steps.length);if(n===lastN)return;lastN=n;
          lines.forEach(function(L,li){var w=0;for(var k=0;k<n;k++)if(steps[k][0]===li)w=steps[k][1]-L.x0+3;else if(steps[k][0]>li)break;
            if(n>0&&steps[n-1][0]>li)w=Math.max(w,steps.filter(function(s2){return s2[0]===li}).slice(-1)[0][1]-L.x0+3);L.r.setAttribute('width',Math.max(0,w))});
          if(n>0&&n<steps.length){var st=steps[n-1],L=lines[st[0]];caret.setAttribute('x',st[1]+2);caret.setAttribute('y',L.y0-1);caret.setAttribute('height',L.y1-L.y0+2);caret.style.opacity=1}else caret.style.opacity=0}
        var boxParts=box?[].filter.call(box.children,function(c){return c!==txt}):[];
        seqs.push({Y:5630,span:0.5,custom:function(p){
          if(gl)gl[0].style.strokeDashoffset=(gl[1]*(1-ease(ph(p,0,0.24)))).toFixed(1);
          var pv=ph(p,0.12,0.2);px.style.opacity=pv>0?1:0;px.style.transform='scale('+back(pv).toFixed(3)+')';
          if(mc){var cv=ph(p,0.22,0.32);mc.style.opacity=cv>0?1:0;mc.style.transform='scale('+back(cv).toFixed(3)+')'}
          if(sl)sl[0].style.strokeDashoffset=(sl[1]*(1-ease(ph(p,0.31,0.4)))).toFixed(1);
          var bv=ph(p,0.4,0.56); if(box){box.style.opacity=bv>0?1:0;box.style.transform='none'} boxParts.forEach(function(n){n.style.clipPath=bv>=1?'none':'inset(0 '+((1-ease(bv))*100).toFixed(1)+'% 0 0)'});
          if(frost)wipe(frost,bv);
          type(ph(p,0.56,0.95))}});
      })();
      // comet on a vertical line: a bright head with a fading tail falls from its top to its bottom.
      // up=true: it rises from the bottom to the top instead; vanish=true: no line is left behind once it lands. Returns set(v) for v 0..1; at 1 the line is shown whole, as drawn in the design.
      var cometN=0;
      function makeComet(n,tail,up,vanish){if(!n)return null;var NS='http://www.w3.org/2000/svg';
        var x=+n.getAttribute('x1'),ya=+n.getAttribute('y1'),yb=+n.getAttribute('y2'),top=Math.min(ya,yb),bot=Math.max(ya,yb),L=bot-top,T=tail||110;
        var g=document.createElementNS(NS,'linearGradient');g.id='cometGrad'+(cometN++);g.setAttribute('gradientUnits','userSpaceOnUse');g.setAttribute('x1',x);g.setAttribute('x2',x);
        [[0,0],[0.85,0.55],[1,1]].forEach(function(st){var e=document.createElementNS(NS,'stop');e.setAttribute('offset',st[0]);e.setAttribute('stop-color','#fff');e.setAttribute('stop-opacity',st[1]);g.appendChild(e)});
        (svg.querySelector('defs')||svg).appendChild(g);
        n.setAttribute('y1',top);n.setAttribute('y2',bot);   // top -> bottom, so the dash runs downward
        var stroke=n.getAttribute('stroke'), op=n.getAttribute('opacity'); n.removeAttribute('opacity'); n.style.strokeDashoffset=0; n.style.opacity=0; var lastV=-1;
        return function(v){if(v===lastV)return;lastV=v;var hd=L*ease(v), pos=up?L-hd:hd-T;   // pos: top of the visible piece, from the line top
          if(v<=0){n.style.opacity=0}
          else if(v>=1){if(vanish){n.style.opacity=0;return}n.style.opacity=op||1;n.setAttribute('stroke',stroke);n.style.strokeDasharray=''}
          else{n.style.opacity=1;n.setAttribute('stroke','url(#'+g.id+')');
            // gradient runs from the tail end (clear) to the head (bright)
            if(up){g.setAttribute('y1',(top+pos+T).toFixed(1));g.setAttribute('y2',(top+pos).toFixed(1))}else{g.setAttribute('y1',(top+pos).toFixed(1));g.setAttribute('y2',(top+hd).toFixed(1))}
            var a=Math.max(0,pos), len=Math.min(pos+T,L)-a;
            n.style.strokeDasharray='0 '+a.toFixed(1)+' '+Math.max(0,len).toFixed(1)+' '+(L+T).toFixed(1)}}}
      // Coming soon: line down to the lilac cube -> cube -> the card
      // cards: the sharp line runs down to the card, the card's outline traces out both ways from where the line touches it, then the inside appears
      function cardSeq(o){
        var NS='http://www.w3.org/2000/svg', u=el(o.union); if(!u)return;
        var orig=u.querySelector('path[mask]'), body=u.querySelector('use');
        var ol=orig.cloneNode(false);ol.removeAttribute('mask');ol.removeAttribute('id');ol.setAttribute('fill','none');ol.setAttribute('stroke-width',(+orig.getAttribute('stroke-width')||2)/2);u.appendChild(ol);
        var L=ol.getTotalLength(), best=0, bd=1e9; for(var i=0;i<=600;i++){var pt=ol.getPointAtLength(L*i/600),d=Math.hypot(pt.x-o.at[0],pt.y-o.at[1]);if(d<bd){bd=d;best=L*i/600}}
        var lines=o.lines.map(function(l){var n=el(l[0]);if(!n)return null;var x1=+n.getAttribute('x1'),y1=+n.getAttribute('y1'),x2=+n.getAttribute('x2'),y2=+n.getAttribute('y2');var tl=Math.hypot(x2-x1,y2-y1);n.style.strokeDasharray=tl;n.style.strokeDashoffset=tl;return {n:n,L:tl,c:Math.min(tl,l[1]),g:ghost(n)}}).filter(Boolean);
        var cb=o.cube?cube(el(o.cube)):null, content=(o.content||[]).map(el).filter(Boolean);
        orig.style.opacity=0; if(body){body.style.clipPath='inset(0 0 100% 0)'}
        u.style.opacity=1;u.style.clipPath='none';u.style.transform='none';
        // comet: a bright head with a fading tail falls down the line into the card, then the outline takes over
        // o.comet: [x, top, bottom, tail] to find an unnamed line, or {id, tail} for a named one; o.cometAt: [from, to] of the progress
        var comet=null;
        // {x, top, bottom, tail, make:true}: draw a fresh line for the comet (for a card that has none)
        if(o.comet&&o.comet.make){var mk=document.createElementNS(NS,'line');[['x1',o.comet.x],['x2',o.comet.x],['y1',o.comet.top],['y2',o.comet.bottom],['stroke',o.comet.stroke||'rgba(255,255,255,.55)'],['stroke-width',1]].forEach(function(a){mk.setAttribute(a[0],a[1])});u.parentNode.insertBefore(mk,u);o.comet={el:mk,tail:o.comet.tail}}
        if(o.comet){var cn=o.comet.el||(Array.isArray(o.comet)?[].find.call(svg.querySelectorAll('line'),function(n){return n.getAttribute('x1')===String(o.comet[0])&&n.getAttribute('y1')===String(o.comet[2])}):el(o.comet.id));
          comet=makeComet(cn,Array.isArray(o.comet)?o.comet[3]:o.comet.tail)}
        var cAt=o.cometAt||[0,0.3], inAt=o.contentAt||[0.6,1];   // contentAt: when the card body and contents come in
        // impact mode (o.impact): everything keys off the moment the comet lands (cAt[1]):
        // a ripple rings out from the landing point, the outline traces out both ways from it, and the
        // card body + contents open as a circle growing from that same point.
        var imp=null;
        if(o.impact){var P=o.at, T0=cAt[1], ubb=u.getBBox();
          var maxR=Math.max.apply(null,[[ubb.x,ubb.y],[ubb.x+ubb.width,ubb.y],[ubb.x,ubb.y+ubb.height],[ubb.x+ubb.width,ubb.y+ubb.height]].map(function(c){return Math.hypot(c[0]-P[0],c[1]-P[1])}));
          var rings=[0,1].map(function(k){var c=document.createElementNS(NS,'circle');[['cx',P[0]],['cy',P[1]],['r',0],['fill','none'],['stroke',o.ripple||'#fff'],['stroke-width',k?1:1.5]].forEach(function(a){c.setAttribute(a[0],a[1])});c.style.opacity=0;c.style.pointerEvents='none';u.parentNode.appendChild(c);return c});
          // each piece is clipped to a circle around the landing point, measured in its own box
          var parts=(body?[body]:[]).concat(content).map(function(n){var b;try{b=n.getBBox()}catch(e){b={x:0,y:0}}return {n:n,x:P[0]-b.x,y:P[1]-b.y}});
          parts.forEach(function(q){q.n.style.clipPath='circle(0px at '+q.x.toFixed(1)+'px '+q.y.toFixed(1)+'px)';q.n.style.opacity=0});
          imp={T0:T0,maxR:maxR,rings:rings,parts:parts}}
        var last=-1;
        seqs.push({Y:o.Y,span:o.span||0.8,custom:function(p){
          if(Math.abs(p-last)<0.0004)return;last=p;
          if(comet)comet(ph(p,cAt[0],cAt[1]));
          var a=ease(ph(p,0.08,0.3)), b=ease(ph(p,0.55,0.8)), ga=ease(ph(p,0,0.12));
          lines.forEach(function(l){if(l.g)l.g[0].style.strokeDashoffset=(l.g[1]*(1-ga)).toFixed(1);var dl=l.c*a+(l.L-l.c)*b;l.n.style.strokeDashoffset=(l.L-dl).toFixed(1)});
          if(cb){var cv=ph(p,0.26,0.34);cb.style.opacity=cv>0?1:0;cb.style.transform='scale('+back(cv).toFixed(3)+')'}
          var h=L/2*ease(imp?ph(p,imp.T0,imp.T0+0.3):ph(p,0.3,0.62));
          if(h>=L/2-0.5){ol.style.opacity=0;orig.style.opacity=1}
          else{orig.style.opacity=0;ol.style.opacity=h>0?1:0;var s0=best-h,s1=best+h,da;
            if(s0>=0&&s1<=L)da=[0,s0,2*h,L];else{var A=s0<0?s1:s1-L,B=s0<0?L+s0:s0;da=[A,B-A,L-B,0]}
            ol.style.strokeDasharray=da.map(function(v){return Math.max(0,v).toFixed(1)}).join(' ');ol.style.strokeDashoffset=0}
          if(imp){
            imp.rings.forEach(function(c,k){var rv=ph(p,imp.T0+k*0.05,imp.T0+0.22+k*0.05);c.setAttribute('r',(10+ease(rv)*(140+k*60)).toFixed(1));c.style.opacity=rv>0&&rv<1?((1-rv)*(k?0.45:0.8)).toFixed(3):0});
            var R=ease(ph(p,imp.T0+0.01,imp.T0+0.42))*imp.maxR;
            imp.parts.forEach(function(q){q.n.style.opacity=R>0?1:0;q.n.style.transform='none';q.n.style.clipPath=R>=imp.maxR?'none':'circle('+R.toFixed(1)+'px at '+q.x.toFixed(1)+'px '+q.y.toFixed(1)+'px)'});
            return}
          if(body){var bv=ph(p,inAt[0],inAt[1]);   /* the card's dark body comes in together with its contents, never as an empty black block */body.style.clipPath=bv>=1?'none':'inset(0 0 '+((1-ease(bv))*100).toFixed(1)+'% 0)'}
          var cv2=ph(p,inAt[0],inAt[1]);content.forEach(function(c){wipe(c,cv2,'d')});
        }});
      }
      // (the hero's entrance now lives in sections/Hero/animate.js)
      cardSeq({union:'Union',Y:4950,at:[960.5,5150],lines:[['Line 314_n',222]],content:['Frame 1000003630','Frame 1000003647','Rectangle 34624296'],span:0.85,comet:[960.5,4928,5150,110]});   // comet: [x, top, bottom, tail length]
      cardSeq({union:'Union_3',Y:6400,at:[658.5,6540],lines:[['Line 313_n',174]],comet:{id:'Line 314_2',tail:90},cometAt:[0,0.28],impact:true,ripple:'#B9A6FF',cube:'Rectangle 34624303',content:['Mask group_2','Frame 1000003630_2','Group 2147236590','Rectangle 34624302_2'],span:0.8});
      cardSeq({union:'Union_2',Y:6520,comet:{make:true,x:1621.5,top:6304,bottom:6540,tail:90},cometAt:[0,0.28],impact:true,ripple:'#ffffff',at:[1621.5,6540],lines:[['Line 315_n',236]],content:['Group 2147236610'],span:0.8});
      // red cube under the right card: line -> cube -> the Explore button
      (function(){var rc=cube(el('Rectangle 34624303_2')), rcom=makeComet(el('Line 314_3'),80,true);
        seqs.push({Y:7420,custom:function(p){if(rcom)rcom(ph(p,0,0.6)); if(rc){var cv=ph(p,0.55,0.8);rc.style.opacity=cv>0?1:0;rc.style.transform='scale('+back(cv).toFixed(3)+')'}}})})();   // a comet rises up the line, then the cube pops where it lands
      // One Signal: the cubes by the story stay put; the photo, progress and rows play while the section is pinned (engine/oneSignalPin.js)
      // pill buttons: the two little end cubes appear together in the middle, slide apart and open the button, then the label flickers on (cyber style)
      [].forEach.call(svg.querySelectorAll('g[id^="Overlay+Border+Shadow+OverlayBlur"]'),function(btn){
        var bb;try{bb=btn.getBBox()}catch(e){return} if(bb.y<4600)return;
        var cubes=[].filter.call(btn.querySelectorAll('rect'),function(r){var w=+r.getAttribute('width'),h=+r.getAttribute('height');return w>5&&w<9&&h>5&&h<9});
        if(cubes.length!==2)return;
        var par=btn.parentNode, fo=[].filter.call(par.children,function(c){return c.tagName==='foreignObject'})[0];
        var cx=bb.x+bb.width/2;
        cubes.forEach(function(c){par.appendChild(c);c.style.transformBox='fill-box';c.style.transformOrigin='50% 50%';c._dx=cx-(+c.getAttribute('x')+(+c.getAttribute('width'))/2)});
        var inner=[].filter.call(btn.children,function(c){return c.tagName!=='rect'});
        seqs.push({Y:bb.y+bb.height/2,fast:1,custom:function(p){
          var a=ease(ph(p,0,0.2)), o=ease(ph(p,0.2,0.62)), t=ph(p,0.62,1);
          cubes.forEach(function(c){c.style.opacity=a>0?1:0;c.style.transform='translate('+(c._dx*(1-o)).toFixed(1)+'px,0) scale('+back(ph(p,0,0.2)).toFixed(3)+')'});
          var k=(50*(1-o)).toFixed(2), clip=o>=1?'':'inset(0 '+k+'% 0 '+k+'%)';
          btn.style.clipPath=clip; if(fo)fo.style.clipPath=clip; btn.style.opacity=o>0?1:0; if(fo)fo.style.opacity=o>0?1:0;
          var f=1;
          inner.forEach(function(n){n.style.opacity=f})}});
      });
      seqs.forEach(function(q){q.content=(q.content||[]).filter(Boolean)});
      (function tick(){
        var rect=svg.getBoundingClientRect(), s=rect.width/1920, top=rect.top, vh=window.innerHeight;
        var room=document.documentElement.scrollHeight-vh-window.scrollY;   // read once, before any piece changes the page
        seqs.forEach(function(q){
          var sy=top+q.Y*s, p=q.span?clamp((vh*0.98-sy)/(vh*q.span)):q.fast?clamp((vh*1.02-sy)/(vh*0.22)):clamp((vh*0.95-sy)/(vh*0.6));
          if(sy<vh&&room<vh*0.5)p=Math.max(p,clamp(1-room/(vh*0.5)));   // near the very bottom: always finish
          if(q.sp==null)q.sp=p; q.sp+=(p-q.sp)*(q.fast?0.25:0.14); if(Math.abs(p-q.sp)<0.0005)q.sp=p; p=q.sp;   // glide toward the scroll position instead of jumping
          if(p===q.drawn)return; q.drawn=p;   // settled: nothing to redraw
          if(q.custom){q.custom(p);return}
          var pc,pl,pt;
          if(q.order==='cube'){pc=ph(p,0,0.36);pl=ph(p,0.2,0.68);pt=ph(p,0.5,1)}else{pl=ph(p,0,0.5);pc=ph(p,0.36,0.66);pt=ph(p,0.52,1)}   // steps overlap so it flows
          if(q.cube){q.cube.style.opacity=pc>0?1:0;q.cube.style.transform='scale('+(back(pc)).toFixed(3)+')'}
          if(q.line){q.line[0].style.strokeDashoffset=(q.line[1]*(1-ease(pl))).toFixed(1)}
          q.content.forEach(function(c){wipe(c,pt,q.dir)});
        });
        requestAnimationFrame(tick)})();
    })();
}
