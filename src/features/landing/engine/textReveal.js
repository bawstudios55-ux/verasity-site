/* Ported from the original index.html. */
export function initTextReveal({ svg, NS, clamp, scope }) {
  const { requestAnimationFrame } = scope;
  /* ---------- grey -> white text reveal on scroll ----------
     Every text block in the design that is part white / part grey is rebuilt as:
     a grey copy underneath + a white copy on top, clipped line by line.
     Scrolling sweeps the white across each line, left to right. */
  var items=[];
  [].forEach.call(svg.querySelectorAll('g'),function(g){
    var ps=[].filter.call(g.children,function(c){return c.tagName==='path'});
    if(ps.length<2)return;
    var allWhite=ps.every(function(p){return /^(white|#fff(fff)?)$/i.test(p.getAttribute('fill')||'')});
    if(!allWhite)return;
    var key=function(p){return (p.getAttribute('fill-opacity')||'1')+'|'+(p.getAttribute('opacity')||'1')};
    var keys={};ps.forEach(function(p){keys[key(p)]=1});
    if(Object.keys(keys).length<2)return;
    // grey level = the dimmest part of the block
    var dim=1;ps.forEach(function(p){dim=Math.min(dim,parseFloat(p.getAttribute('fill-opacity')||'1')*parseFloat(p.getAttribute('opacity')||'1'))});
    // line boxes from each glyph contour
    var boxes=[];
    ps.forEach(function(p){
      (p.getAttribute('d')||'').split(/(?=M)/).forEach(function(seg){
        if(!seg.trim())return;var t=document.createElementNS(NS,'path');t.setAttribute('d',seg);g.appendChild(t);
        var b=t.getBBox();g.removeChild(t);if(b.width*b.height>0)boxes.push(b);
      });
    });
    if(!boxes.length)return;
    boxes.sort(function(a,b){return (a.y+a.height/2)-(b.y+b.height/2)});
    var lines=[];
    boxes.forEach(function(b){
      var cy=b.y+b.height/2,L=lines[lines.length-1];
      if(L&&cy<L.y1&&cy>L.y0){L.x0=Math.min(L.x0,b.x);L.x1=Math.max(L.x1,b.x+b.width);L.y0=Math.min(L.y0,b.y);L.y1=Math.max(L.y1,b.y+b.height)}
      else lines.push({x0:b.x,x1:b.x+b.width,y0:b.y,y1:b.y+b.height});
    });
    // grey base
    ps.forEach(function(p){p.setAttribute('fill-opacity',dim);p.removeAttribute('opacity')});
    // white copy, clipped per line
    var id='rv'+items.length, cp=document.createElementNS(NS,'clipPath');cp.setAttribute('id',id);
    var rects=lines.map(function(L){var r=document.createElementNS(NS,'rect');r.setAttribute('x',L.x0-2);r.setAttribute('y',L.y0-4);r.setAttribute('height',L.y1-L.y0+8);r.setAttribute('width',0);cp.appendChild(r);return r});
    svg.querySelector('defs').appendChild(cp);
    var top=document.createElementNS(NS,'g');top.setAttribute('clip-path','url(#'+id+')');
    ps.forEach(function(p){var c=p.cloneNode(true);c.setAttribute('fill-opacity','1');top.appendChild(c)});
    g.appendChild(top);
    var total=lines.reduce(function(s,L){return s+(L.x1-L.x0+4)},0);   // same widths the sweep uses, so the last word fills completely
    var gr=g.getBoundingClientRect(), sr=svg.getBoundingClientRect(), dY=(gr.top-sr.top)/(sr.width/1920);
    items.push({g:g,lines:lines,rects:rects,total:total,last:-1,stat:dY>2700});   // after section 2 the text is plain, no sweep
  });
  function update(){
    var H=window.innerHeight, room=document.documentElement.scrollHeight-H-window.scrollY;
    // measure everything before changing anything, so the browser lays the SVG out once per frame, not once per item
    var boxes=items.map(function(it){return it.stat?null:it.g.getBoundingClientRect()});
    items.forEach(function(it,n){
      if(it.stat){if(it.last!==1){it.last=1;it.lines.forEach(function(L,i){it.rects[i].setAttribute('width',L.x1-L.x0+4)})}return}
      var b=boxes[n];
      var p=it.prog?it.prog():clamp((H*0.85-b.top)/(H*0.45+b.height*0.5),0,1);
      // text near the very end of the page can't scroll far up: finish its sweep as you reach the bottom
      if(!it.prog&&b.top<H&&room<H*0.5)p=Math.max(p,clamp(1-room/(H*0.5),0,1));
      if(it.sp==null)it.sp=p; it.sp+=(p-it.sp)*0.14; if(Math.abs(p-it.sp)<0.001)it.sp=p; p=it.sp;   // glide with the cubes
      if(Math.abs(p-it.last)<0.0008)return;it.last=p;
      var left=p*it.total;
      it.lines.forEach(function(L,i){var w=L.x1-L.x0+4,show=clamp(left,0,w);it.rects[i].setAttribute('width',show);left-=w});
    });
  }
  (function loop(){try{update()}catch(e){}requestAnimationFrame(loop)})();
  scope.listen('resize',update);update();
  window.__revealUpdate=update; window.__revealItems=items;
  return items;
}
