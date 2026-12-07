/* Ported from the original index.html. */
export function initPodiumSpin({ scope }) {
  const { requestAnimationFrame } = scope;
  /* ---------- hero podium: slow constant spin, speeds up while scrolling ---------- */
  (function(){
    var v=document.getElementById('podiumVid'); if(!v||!v.getAttribute('src'))return;
    v.muted=true; var BASE=1, MAX=4, rate=BASE, vel=0, lastY=window.scrollY, visible=true;
    var faded=false, rateSetAt=0;
    var tryPlay=function(){if(faded)return;var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})};
    tryPlay(); ['touchstart','click','scroll'].forEach(function(ev){scope.listen(ev,tryPlay,{once:true,passive:true})});
    if('IntersectionObserver' in window)scope.observe(v,function(es){visible=es[0].isIntersecting;if(visible)tryPlay();else v.pause()});
    (function loop(){
      var y=window.scrollY,dy=Math.abs(y-lastY);lastY=y;
      vel+=(Math.min(dy,120)-vel)*0.12;                // smoothed scroll speed
      var target=BASE+Math.min(MAX-BASE,vel*0.06);      // faster while scrolling
      rate+=(target-rate)*(target>rate?0.12:0.03);      // quick to speed up, gentle to settle back
      // once the story video has fully replaced the loop (opacity 0), stop decoding a video nobody can see
      var gone=v.style.opacity==='0';
      if(gone!==faded){faded=gone;if(faded)v.pause();else if(visible)tryPlay()}
      // changing playbackRate is costly for the media pipeline, so do it at most 10 times a second
      var now=performance.now();
      if(visible&&!faded&&now-rateSetAt>100&&Math.abs(v.playbackRate-rate)>0.02){rateSetAt=now;try{v.playbackRate=rate}catch(e){}}
      requestAnimationFrame(loop);
    })();
  })();
}
