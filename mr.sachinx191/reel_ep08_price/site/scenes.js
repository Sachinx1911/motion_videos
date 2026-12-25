// ep08 "फक्त Price वाचा" (@mr.sachinx191): STARTER page only, so that Studio lists the reel. Real scenes come after the voice and the storyboard OK (page engine: ep07 scenes.js).
const END=3;window.END=END;
function buildScenes(){
  const st=document.createElement('style');st.textContent='@font-face{font-family:M;font-weight:800;src:url(a/Mukta-ExtraBold.ttf)}#pg{position:absolute;inset:0;z-index:9;background:url(a/paper_bg.jpg)}';document.head.appendChild(st);
  const cd=(x,f)=>`<path d="M${x} 960V1290" stroke="${K.ink}" stroke-width="10"/>`+Rr(x-55,890,110,72,8,f,8);   // the hammer shape of the script: small body on top, long lower wick
  const d=document.createElement('div');d.id='pg';
  d.innerHTML=`<svg viewBox="0 0 1080 1920" width="1080" height="1920">`+Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 08/20',34)+TX(540,420,'फक्त PRICE वाचा',96)+cd(340,K.green)+cd(740,'#cfd6cf')+TX(540,1130,'?',150)+TX(540,1480,'Script draft: voice नंतर storyboard',40,K.grey)+`</svg>`;
  document.getElementById('root').appendChild(d);
}
