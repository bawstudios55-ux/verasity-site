/* Ported from the original index.html. */
import { textSweep } from './textSweep';
import { shiftLayout } from '../sections/Shift/layout';
export function initPodiumStory({ svg, scope }) {
  const { requestAnimationFrame } = scope;
  var pinY = 0, pinStart = 0, pinEnd = 1; // implicit globals in the original; initialised so the first frame is never NaN
  /* ---------- podium story (Versaty video): hero -> glowing edge -> top opens -> tick rises -> green finale ---------- */
  (function(){
    var lshade=document.getElementById('lshade'), stage=document.getElementById('stage'), story=document.getElementById('storyVid'), loopV=document.getElementById('podiumVid');
    var END=4593+shiftLayout.stageExtend;   // stage covers Hero + the three Shift blocks (design units)
    // keep the page's dark base below the stage, so the binary texture further down still blends like in Figma
    var bg=svg.querySelector('#Homepage > rect'); if(bg){bg.setAttribute('y',String(END));bg.setAttribute('height',String(11358-END))}
    // the design's still podium pictures make way for the video
    ['frame-01 1','Rectangle 34624267','image 382_2','image 382_3','Rectangle 34624304','Rectangle 34624267_2','Rectangle 34624268','Rectangle 34624267_3','Rectangle 34624267_4','Rectangle 34624269','Rectangle 34624268_2','Codex Image 1 Oct 2026, 16_53_53 2']
      .forEach(function(id){var e=document.getElementById(id);if(e)e.style.display='none'});
    [].forEach.call(svg.querySelectorAll('rect[fill="url(#pattern7_2_167)"],rect[fill="url(#paint15_radial_2_167)"]'),function(r){r.style.display='none'});
    /* one copy of the Shift text, pinned while the three Shift blocks scroll by */
    var NSV='http://www.w3.org/2000/svg';
    var pinSvg=document.createElementNS(NSV,'svg');pinSvg.setAttribute('viewBox','0 0 1920 11358');pinSvg.setAttribute('preserveAspectRatio','xMidYMin meet');pinSvg.setAttribute('fill','none');
    pinSvg.setAttribute('style','position:absolute;left:0;top:0;width:100%;height:auto;overflow:visible;pointer-events:none;will-change:transform');
    document.querySelector('.stage-in').appendChild(pinSvg);
    // the Shift copy is HTML (sections/Shift): its layer moves with the pinned layer, piece by piece
    var pinHtml=document.getElementById('shiftPin');
    function noteIn(parentId){var par=document.getElementById(parentId);return par?[].filter.call(par.children,function(c){return (c.id||'').indexOf('Cyber risk no longer')===0})[0]:null}
    var keep=['Frame 1000003628','Frame 1000003654','Line 309','Group 2147236553','Group 2147236554'].map(function(id){return document.getElementById(id)});keep.push(noteIn('Frame 1000003661'));
    // the long guide line under the Shift heading fades out as it runs away from the corner squares
    (function(){var l=document.getElementById('Line 309');if(!l)return;var d=svg.querySelector('defs')||svg.insertBefore(document.createElementNS(NSV,'defs'),svg.firstChild);
      var g=document.createElementNS(NSV,'linearGradient');g.id='line309fade';g.setAttribute('gradientUnits','userSpaceOnUse');g.setAttribute('x1','-22');g.setAttribute('y1','0');g.setAttribute('x2','1295');g.setAttribute('y2','0');
      [[0,0],[0.07,1],[0.14,1],[0.72,0]].forEach(function(st){var e=document.createElementNS(NSV,'stop');e.setAttribute('offset',st[0]);e.setAttribute('stop-color','#fff');e.setAttribute('stop-opacity',st[1]);g.appendChild(e)});
      d.appendChild(g);l.setAttribute('stroke','url(#line309fade)');l.setAttribute('opacity','0.6')})();
    var inG=[], inOrder=[0,1,2,2,2,3];   // label, heading, guide lines, note: they come in one after another
    keep.forEach(function(n,k){if(!n)return;var m=svg.getScreenCTM().inverse().multiply(n.getScreenCTM());var g=document.createElementNS(NSV,'g');g.setAttribute('transform',(inOrder[k]===2?'translate(0 '+shiftLayout.guidesDown+') ':'')+'matrix('+[m.a,m.b,m.c,m.d,m.e,m.f].join(' ')+')');n.parentNode.removeChild(n);g.appendChild(n);
      var w=document.createElementNS(NSV,'g');w.id='shift-pin-'+k;w.appendChild(g);w.style.willChange='transform,opacity';pinSvg.appendChild(w);inG.push([w,inOrder[k]])});
    // guide lines that draw outward from the two little squares as you scroll
    var grow=[], sqs=[];
    function makeGrow(){
      function prep(l,x1,y1,x2,y2){l.setAttribute('x1',x1);l.setAttribute('y1',y1);l.setAttribute('x2',x2);l.setAttribute('y2',y2);
        var L=Math.hypot(x2-x1,y2-y1);l.style.strokeDasharray=L;l.style.strokeDashoffset=L;grow.push([l,L])}
      var up=document.getElementById('Line 312_4'), dn=document.getElementById('Line 312_3'), h=document.getElementById('Line 309');
      if(up)prep(up,99.5,2215,99.5,2040);
      if(dn)prep(dn,98.5,2235,98.5,4200);   // runs on past the stage end, where the Platform section picks it up
      ['Rectangle 34624271_3','Rectangle 34624271_4'].forEach(function(id){var q=document.getElementById(id);if(q){q.style.transformBox='fill-box';q.style.transformOrigin='50% 50%';sqs.push(q)}});
      if(h){var h2=h.cloneNode(false);h2.removeAttribute('id');h.parentNode.insertBefore(h2,h.nextSibling);prep(h,100,2225.5,-22,2225.5);prep(h2,100,2225.5,1295,2225.5)}
    }
    makeGrow();

    ['Frame 1000003655_2','Frame 1000003654_2','Line 309_2','Group 2147236553_2','Group 2147236554_2','Frame 1000003696','Line 309_3','Group 2147236553_3','Group 2147236554_3']
      .forEach(function(id){var e=document.getElementById(id);if(e)e.style.display='none'});
    [noteIn('Frame 1000003664'),noteIn('Frame 1000003674_2')].forEach(function(e){if(e)e.style.display='none'});
    // the channel tags join the pinned layer, on the right, centred in the window
    var colG=document.getElementById('Frame 1000003672'), spineL=document.getElementById('Line 315_3');
    [colG,spineL].forEach(function(n){if(!n)return;var m=svg.getScreenCTM().inverse().multiply(n.getScreenCTM());var g=document.createElementNS(NSV,'g');g.setAttribute('transform','translate(0 -870) matrix('+[m.a,m.b,m.c,m.d,m.e,m.f].join(' ')+')');n.parentNode.removeChild(n);g.appendChild(n);pinSvg.appendChild(g)});
    if(colG)colG.removeAttribute('transform'); if(spineL)spineL.removeAttribute('transform');
    // no stray guide lines scrolling past the pinned text: hide the page's thin lines in the Hero-to-Shift area
    [].forEach.call(svg.querySelectorAll('line, path, rect'),function(n){
      if(pinSvg.contains(n)||n.closest('defs')||n.closest('clipPath'))return;
      var b;try{b=n.getBBox()}catch(e){return}
      if(b.y>1240&&b.y<4600&&(b.width<3||b.height<3)&&(b.width>40||b.height>40))n.style.display='none';
    });
    // line the top of the tag stack up with the top of the 'The shift [ See how verasity connects risk ]' label
    window.__alignTags=function(){
      if(!window.__tagsLaidOut||!window.__tagsLaidOut()||!colG)return;
      var label=document.getElementById('Frame 1000003628'), first=document.getElementById('Frame 1000003675');
      var box=first&&[].filter.call(first.querySelectorAll('rect'),function(r){return +r.getAttribute('width')>60})[0];
      if(!label||!box)return;
      var tr0=first.style.transform,tn0=first.style.transition;first.style.transition='none';first.style.transform='none';
      var s=pinSvg.getBoundingClientRect().width/1920, dy=(label.getBoundingClientRect().top-box.getBoundingClientRect().top)/s;
      first.style.transform=tr0;void first.getBoundingClientRect();first.style.transition=tn0;
      [colG.parentNode, spineL&&spineL.parentNode].forEach(function(w){if(!w)return;w.setAttribute('transform','translate(0 '+dy.toFixed(2)+') '+w.getAttribute('transform'))});
    };
    window.__alignTags();

    // the pinned heading fills grey -> white across the whole Shift run
    (window.__revealItems||[]).forEach(function(it){if(pinSvg.contains(it.g))it.prog=function(){return Math.max(0,Math.min(1,(pinY-pinStart)/Math.max(1,pinEnd-pinStart)))}});
    var heroFades=['Rectangle 513'].map(function(id){return document.getElementById(id)}).filter(Boolean);
    // scroll stops (design units, centre of each block) and the video moment shown there
    var HERO_TOP=215;
    var STOPS=[[0,0],[2006,3.0],[3083,7.0],[4050,12.1]];   // [block centre, seconds]
    // where the podium's light line / beam sits in the video (share of the video width), every 0.1 s
    var BEAM=[0.490,0.490,0.490,0.490,0.490,0.490,0.490,0.491,0.492,0.494,0.498,0.503,0.511,0.521,0.533,0.547,0.562,0.577,0.592,0.607,0.622,0.637,0.652,0.667,0.682,0.697,0.711,0.726,0.741,0.756,0.771,0.786,0.801,0.816,0.831,0.846,0.861,0.876,0.891,0.906,0.920,0.931,0.935,0.932,0.921,0.905,0.886,0.868,0.852,0.837,0.823,0.809,0.795,0.782,0.769,0.757,0.745,0.734,0.724,0.715,0.706,0.698,0.689,0.680,0.671,0.662,0.654,0.645,0.638,0.631,0.624,0.618,0.612,0.606,0.602,0.598,0.595,0.592,0.591,0.590,0.590,0.590,0.591,0.593,0.595,0.598,0.603,0.607,0.613,0.618,0.623,0.629,0.634,0.640,0.646,0.652,0.658,0.664,0.669,0.674,0.679,0.684,0.688,0.693,0.697,0.702,0.706,0.710,0.713,0.716,0.718,0.721,0.723,0.725,0.727,0.729,0.730,0.731,0.731,0.731,0.731,0.731,0.731];
    function beamAt(t){var i=Math.max(0,Math.min(BEAM.length-1.001,t*10)),k=Math.floor(i),f=i-k;return BEAM[k]*(1-f)+BEAM[Math.min(BEAM.length-1,k+1)]*f}
    var stageIn0=document.querySelector('.stage-in');
    // one thin grey line that stays put: the tag squares sit on it and the video's beam is kept on it
    var bLine=document.createElement('div');bLine.id='beamLine';
    bLine.setAttribute('style','position:absolute;top:0;height:0;width:1px;left:0;pointer-events:none;opacity:0;transition:opacity .45s ease;background:linear-gradient(180deg,rgba(255,255,255,0) 0,rgba(255,255,255,.22) 12%,rgba(255,255,255,.22) 100%)');
    stageIn0.insertBefore(bLine,document.getElementById('lshade').nextSibling);
    // the video fades into the page where the stage ends; this sits under the text so the copy stays bright
    var FADE_H=236, endFade=document.createElement('div');
    endFade.setAttribute('style','position:absolute;left:0;top:0;width:100%;pointer-events:none;background:linear-gradient(180deg,rgba(15,15,15,0) 0,#0f0f0f 55%,#0f0f0f 100%)');
    stageIn0.insertBefore(endFade,document.getElementById('lshade'));
    story.style.transformOrigin='0 0';
        var shownT=0, HAND=40, FADE=360, ySm=0, vS=1, vX=0;   // the slowly turning podium hands over to the scroll video over this much scroll   // design units of scroll over which the rotating loop hands over to the story
    var drawnText='', sweep=textSweep(document.querySelector('[data-sweep="shift"]'),scope), sweepSp=null;
    function sc(){return svg.getBoundingClientRect().width/1920}
    function frame(){
      var s=sc(), vhU=window.innerHeight/s, y=window.scrollY/s;
      stage.style.height=(END*s)+'px';
      // keep the end fade on the page's last stage rows (the inner stage is sticky, so offset by how far it has slid)
      var slid=stageIn0.getBoundingClientRect().top-stage.getBoundingClientRect().top;
      endFade.style.height=(FADE_H*s+2).toFixed(1)+'px'; endFade.style.transform='translate3d(0,'+((END-FADE_H)*s-slid).toFixed(1)+'px,0)';
      // scroll position -> video time, piecewise between the block stops
      // the story holds on its first frame (the same shot as the rotating loop) until the loop has handed over, so the two never ghost
      var pts=STOPS.map(function(st,i){return [i===0?HAND:st[0]-vhU/2, st[1]]});
      var T=pts[pts.length-1][1];
      for(var i=0;i<pts.length-1;i++){if(y<=pts[i+1][0]){var f=Math.max(0,(y-pts[i][0])/Math.max(1,pts[i+1][0]-pts[i][0]));T=pts[i][1]+f*(pts[i+1][1]-pts[i][1]);break}}
      shownT+=(T-shownT)*0.1; if(Math.abs(T-shownT)<0.002)shownT=T;
      // picture sits like the design's hero picture at the top, centred in the window from the first Shift block on
      var t=Math.min(1,y/Math.max(1,pts[1][0])), topU=HERO_TOP*(1-t)+(vhU/2-540)*t;
      var tr='translate3d(0,'+(topU*s).toFixed(1)+'px,0)';
      var cw=stageIn0.clientWidth;
      // the spinning loop is nudged to sit exactly where the story's first frame sits, so the hand-over doesn't ghost
      // the story video slides (and zooms just enough) so its beam lands on the fixed line - never leaving an empty edge
      var lineX=(window.__spineX!=null?window.__spineX:cw*0.66), bx=beamAt(shownT);
      // once the tags have gone, the beam drifts toward the middle so the whole tick stays in view
      var mm=Math.max(0,Math.min(1,(shownT-6.5)/1.0)); mm=mm*mm*(3-2*mm); var aimX=lineX*(1-mm)+cw*0.62*mm, L=aimX/cw;
      var al=Math.max(0,Math.min(1,(shownT-1.6)/1.2)); al=al*al*(3-2*al);
      // the story fills the whole window once the Shift section starts (no visible video edges on any screen shape), plus a light zoom for sliding
      var H0=cw*9/16, vh0=window.innerHeight;
      var Stgt=1.04+0.05*al, Wt=cw*Stgt;   // just a light zoom for the slide (no blow-up); the soft edges hide the borders
      vS+=(Stgt-vS)*0.08;
      var Wn=cw*vS, dxt=Math.max(cw-Wt,Math.min(0,aimX-bx*Wt))*al-(Wt-cw)/2*(1-al);
      vX+=(dxt-vX)*0.08; vX=Math.max(cw-Wn,Math.min(0,vX));   // clamp to the size actually on screen, so an edge never peeks in
      var dyC=(vh0-vS*H0)/2, dy=(topU*s-(vS-1)*H0/2)*(1-t)+dyC*t;
      story.style.transform='translate3d('+vX.toFixed(1)+'px,'+dy.toFixed(1)+'px,0) scale('+vS.toFixed(4)+')';
      // the spinning loop rides on the story's exact position (plus its small nudge), so both always line up and cover the screen
      loopV.style.transformOrigin='0 0';loopV.style.transform='translate3d('+(vX+vS*(-0.0033*cw)).toFixed(1)+'px,'+(dy+vS*(-0.0135*H0)).toFixed(1)+'px,0) scale('+(vS*0.99).toFixed(4)+')';
      // the line lives with the cubes: it grows down with them and goes away with them
      var sp=window.__spineProg||0, up=window.__tagsUp;
      var lo=up?0:Math.max(0,Math.min(1,sp*6));
      bLine.style.left=(lineX-0.5).toFixed(1)+'px';
      if(window.__spineTop!=null){var n6=window.__spineRows||6;bLine.style.height=(window.__spineTop+(32+Math.max(0,Math.min(1,sp))*(n6-1)*76)*window.__spineU).toFixed(1)+'px'}
      bLine.style.opacity=lo.toFixed(3);
      // Shift text: scrolls in with the page, then holds where it sits in the 1st Shift block; the stage releases it at the Platform section
      // Shift text: already sitting in its final spot; it fades and rises in, piece by piece, as the podium settles in the middle
      var Ypin=2006-vhU/2; pinSvg.style.transform='translate3d(0,'+(-Ypin*s).toFixed(1)+'px,0)'; if(pinHtml)pinHtml.style.transform=pinSvg.style.transform;
      var r0=Ypin*0.42, rLen=Ypin*0.34;
      var textState=y+'|'+r0; if(textState!==drawnText){drawnText=textState;   // the text and lines depend only on scroll position and size
      inG.forEach(function(p){var q=Math.max(0,Math.min(1,(y-r0-p[1]*rLen*0.12)/(rLen*0.6)));q=1-Math.pow(1-q,3);
        p[0].style.opacity=q>0?1:0;p[0].style.transform='translate(0px,'+((1-q)*28).toFixed(2)+'px)';p[0].style.clipPath=q>=1?'none':'inset(0 0 '+((1-q)*100).toFixed(1)+'% 0)'});
      var gq=Math.max(0,Math.min(1,(y-(r0+rLen*0.2))/(rLen*0.8))); gq=gq<.5?4*gq*gq*gq:1-Math.pow(-2*gq+2,3)/2;   // lines draw out while the text comes in
      // the two little squares fade and ease up from small first, then the lines draw out of them
      var sq=Math.max(0,Math.min(1,(y-r0)/(rLen*0.3))); var sqe=1-Math.pow(1-sq,3);
      sqs.forEach(function(q){q.style.opacity=sqe.toFixed(3);q.style.transform='scale('+(0.3+0.7*sqe).toFixed(3)+')'});
      grow.forEach(function(g){g[0].style.strokeDashoffset=(g[1]*(1-gq)).toFixed(1)});
      }
      pinY=y; pinStart=Ypin; pinEnd=(END-vhU)-60;
      // the heading fills grey -> white across the whole Shift run (gliding, like the rest)
      var sp0=Math.max(0,Math.min(1,(pinY-pinStart)/Math.max(1,pinEnd-pinStart))); if(sweepSp==null)sweepSp=sp0; sweepSp+=(sp0-sweepSp)*0.14; if(Math.abs(sp0-sweepSp)<0.001)sweepSp=sp0; sweep(sweepSp);
      // tags show while the podium opens, and leave before the tick rises
      if(window.__setChips)window.__setChips((shownT-2.7)/1.6,shownT>=6.4);
      // soft dark on the left once the podium has moved right, so the text stays readable
      var k=Math.min(1,Math.max(0,(shownT-4.2)/1.5));lshade.style.width=(820*s).toFixed(0)+'px';lshade.style.opacity=(k*0.75).toFixed(3);
      // rotating loop at the top, handing over to the story as soon as you scroll
      ySm+=(y-ySm)*0.12; if(Math.abs(y-ySm)<0.5)ySm=y; // the turning podium stays (and keeps turning, even when you stop) until the story camera starts to move in
      var fade=Math.min(1,Math.max(0,(shownT-1.2)/0.5)); fade=fade*fade*(3-2*fade); loopV.style.opacity=1-fade;
      heroFades.forEach(function(e){e.style.opacity=1-fade});
      var vt=Math.min(shownT,(story.duration||12.2)-0.04);
      if(story.readyState>=1&&!story.seeking&&Math.abs(story.currentTime-vt)>0.02)story.currentTime=vt;
      requestAnimationFrame(frame);
    }
    try{story.load()}catch(e){}
    requestAnimationFrame(frame);
  })();
}
