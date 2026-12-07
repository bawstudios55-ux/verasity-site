/* Ported line-for-line from the original index.html. */
export function initPlatformSection({ svg }) {
    // Platform section: match the PDF
    (function(){
      var NS='http://www.w3.org/2000/svg', XH='http://www.w3.org/1999/xhtml', defs=svg.querySelector('defs');
      // 1) drop the extra guide lines (middle above the card, and the left / middle / right / cross lines around 'Coming soon')
      []   /* all of the design's guide lines stay */.forEach(function(id){var e=document.getElementById(id);if(e)e.style.display='none'});
      function grad(id,x1,y1,x2,y2,stops){var g=document.createElementNS(NS,'linearGradient');g.id=id;g.setAttribute('gradientUnits','userSpaceOnUse');[['x1',x1],['y1',y1],['x2',x2],['y2',y2]].forEach(function(a){g.setAttribute(a[0],a[1])});
        stops.forEach(function(st){var e=document.createElementNS(NS,'stop');e.setAttribute('offset',st[0]);e.setAttribute('stop-color','#fff');e.setAttribute('stop-opacity',st[1]);g.appendChild(e)});defs.appendChild(g)}
      // 2) frosted glass behind the +41% box
      var stat=document.getElementById('Frame 1000003588_n')||document.getElementById('Frame 1000003588_6');
      if(stat){
        // real frosted glass: a blurred copy of the picture behind the card, clipped to the card's rounded shape, with a warm tint and a soft sheen
        var X=365,Y=5615,W=201,Hh=153,pic=document.getElementById('Group 2147236577');
        var cp=document.createElementNS(NS,'clipPath');cp.id='frostClip';var cr=document.createElementNS(NS,'rect');[['x',X],['y',Y],['width',W],['height',Hh],['rx',8]].forEach(function(a){cr.setAttribute(a[0],a[1])});cp.appendChild(cr);defs.appendChild(cp);
        var fl=document.createElementNS(NS,'filter');fl.id='frostBlur';fl.setAttribute('filterUnits','userSpaceOnUse');[['x',X-40],['y',Y-40],['width',W+80],['height',Hh+80]].forEach(function(a){fl.setAttribute(a[0],a[1])});
        fl.innerHTML='<feGaussianBlur stdDeviation="7" edgeMode="duplicate"/><feColorMatrix type="saturate" values="1.25"/>';defs.appendChild(fl);
        grad('frostSheen',X,Y,X+W*0.9,Y+Hh,[[0,.16],[.4,.05],[1,0]]);
        var fg=document.createElementNS(NS,'g');fg.id='frostStat';
        if(pic){var inner=document.createElementNS(NS,'g');inner.setAttribute('filter','url(#frostBlur)');var cl=pic.cloneNode(true);cl.removeAttribute('id');[].forEach.call(cl.querySelectorAll('[id]'),function(n){n.removeAttribute('id')});inner.appendChild(cl);
          var cg=document.createElementNS(NS,'g');cg.setAttribute('clip-path','url(#frostClip)');cg.appendChild(inner);fg.appendChild(cg)}
        function R(a,x){var r=document.createElementNS(NS,'rect');a.forEach(function(k){r.setAttribute(k[0],k[1])});fg.appendChild(r)}
        R([['x',X],['y',Y],['width',W],['height',Hh],['rx',8],['fill','#2a1208'],['fill-opacity',.42]]);
        R([['x',X],['y',Y],['width',W],['height',Hh],['rx',8],['fill','url(#frostSheen)']]);
        R([['x',X+.5],['y',Y+.5],['width',W-1],['height',Hh-1],['rx',7.5],['fill','none'],['stroke','#fff'],['stroke-opacity',.16]]);
        stat.parentNode.insertBefore(fg,stat)}
      // 3) thin light edge on the open '04 Deepfake Simulation' card
      var c4=document.getElementById('Frame 1000003640_2');
      if(c4){grad('c04edge',698,5861,1820,6050,[[0,.5],[.45,.08],[.8,.05],[1,.35]]);var pth=document.createElementNS(NS,'rect');
        [['x',698.5],['y',5861.5],['width',1121],['height',188],['rx',15.5],['fill','none'],['stroke','url(#c04edge)'],['stroke-width',1]].forEach(function(a){pth.setAttribute(a[0],a[1])});c4.appendChild(pth)}
      // 4) the round arrow buttons: dark disc with a soft rim, like the PDF
      var n=0;[].forEach.call(svg.querySelectorAll('rect[width="42"][height="42"][rx="21"]'),function(r){var x=+r.getAttribute('x'),y=+r.getAttribute('y');var id='disc'+(n++);
        grad(id,x,y,x+42,y+42,[[0,.45],[.5,.06],[1,.18]]);
        var bg=document.createElementNS(NS,'circle');bg.setAttribute('cx',x+21);bg.setAttribute('cy',y+21);bg.setAttribute('r',21);bg.setAttribute('fill','#050505');bg.setAttribute('fill-opacity','.7');r.parentNode.insertBefore(bg,r);
        var rim=document.createElementNS(NS,'circle');rim.setAttribute('cx',x+21);rim.setAttribute('cy',y+21);rim.setAttribute('r',20.5);rim.setAttribute('fill','none');rim.setAttribute('stroke','url(#'+id+')');rim.setAttribute('stroke-width',1);r.parentNode.insertBefore(rim,r.nextSibling)});
    })();
    // cards in the lower sections get a solid dark body (the design's frosted backing), so the 0/1 texture doesn't show through them
    [].forEach.call(svg.querySelectorAll('mask'),function(mk){
      var sh=mk.querySelector('path[id^="Union_"]'); if(!sh||(mk.getAttribute('style')||'').indexOf('alpha')<0)return;
      var y=+(mk.getAttribute('y')||0); if(y<6000)return;
      [].forEach.call(svg.querySelectorAll('[mask="url(#'+mk.id+')"]'),function(u){
        var f=document.createElementNS('http://www.w3.org/2000/svg','path');f.setAttribute('d',sh.getAttribute('d'));f.setAttribute('fill','#0a0a0a');f.setAttribute('fill-opacity','0.94');
        u.parentNode.insertBefore(f,u)});
      // customer cards: picture shown at full strength and the grey studio backdrop toned down, as in the PDF
      sh.setAttribute('fill','#000');sh.setAttribute('fill-opacity','1');   // pictures inside the cards at full strength
      if(y>9500){
        [].forEach.call(svg.querySelectorAll('[mask="url(#'+mk.id+')"] g[id^="image 381"]'),function(g){g.setAttribute('opacity','0.65')})}});
    // card outlines: bring the thin edge line of each lower card above its picture and dark backing, as in the PDF
    [].forEach.call(svg.querySelectorAll('g[id^="Union_"]'),function(u){
      var sp=[].filter.call(u.children,function(c){return c.tagName==='path'&&c.getAttribute('stroke')})[0]; if(!sp)return;
      var bb=u.getBBox(); if(bb.y<6000)return;
      var cands=[].filter.call(svg.querySelectorAll('g[mask]'),function(m){var b=m.getBBox();return Math.abs(b.x-bb.x)<120&&Math.abs(b.y-bb.y)<120&&!m.closest('mask')});
      var m=cands[0]; if(!m)return; var c=sp.cloneNode(true); m.parentNode.insertBefore(c,m.nextSibling)});   // only the edge line, never the card fill
    // side customer cards: their edge fade takes the exact card shape, so it no longer shows as a hard dark box
    [['Rectangle 34624299_2','Mask group_3'],['Rectangle 34624298_5','Mask group_5']].forEach(function(pr){
      var f=document.getElementById(pr[0]), mg=document.getElementById(pr[1]); if(!f||!mg)return;
      var shp=[].filter.call(mg.querySelectorAll('path'),function(p){return p.getAttribute('fill')==='#0a0a0a'})[0]; if(shp)f.setAttribute('d',shp.getAttribute('d'))});
}
