// reel_flat_2027 "2027 मध्ये flat स्वस्त होणार का?" SHELL ONLY: script stage, no look chosen yet (see HANDOVER.md). Replace after the voice + look OK.
const END=5;
camAt=()=>({s:1,x:0,y:0,r:0});
function buildScenes(){
  document.getElementById('root').style.background='#22262b';
  const d=document.createElement('div');d.style.cssText='position:absolute;left:90px;top:780px;width:760px;font:700 64px/1.4 P,M;color:#fff';
  d.textContent='2027 मध्ये flat स्वस्त होणार का? (script stage)';stage().appendChild(d);
}
