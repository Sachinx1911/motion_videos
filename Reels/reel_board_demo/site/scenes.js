// Board demo: 9 s, no voice. Times stand in for spoken words (a real reel uses Q('शब्द') from cues.js).
function buildScenes(){
  BOARD({tex:'cork',w:3100,h:3500});
  const dim={rad:430,dim:.55}, wide={rad:1700,dim:.12};
  // cluster 1: old building + DA
  BPHOTO(0,99,700,1000,560,'B1_old_building.jpg',{ratio:.82,cap:'जुनी इमारत',rot:-3});
  BDOC(.9,99,1520,960,720,{head:'विकास करारनामा',sub:'Development Agreement (DA)',line:'सोसायटी ⇄ बिल्डर',lineAt:3,rows:8,rot:-1.2,seal:true});
  // cluster 2: PAAA
  BDOC(3.35,99,2380,1180,680,{head:'कायम पर्यायी निवास करार',sub:'PAAA',line:'प्रत्येक सदस्य ⇄ बिल्डर',lineAt:4,rows:8,rot:1.8});
  // cluster 3: Index II + GR + new tower
  BDOC(5.35,99,1520,2200,680,{head:'सूची क्र. 2',sub:'Index II',line:'दस्त नोंदणी क्रमांक',lineAt:2,rows:7,rot:-.8});
  BCARD(6.9,99,2400,2300,600,'शासन निर्णय (GR)',['पुनर्विकास नियम','सोसायटी + सदस्य'],{rot:2.5,band:'#2A3F6B'});
  BPHOTO(7.1,99,700,2250,540,'B3_new_tower.jpg',{ratio:.82,cap:'नवी इमारत',rot:2.5});
  // hits
  BMARK('hl',1.85,99,1520,1088,450,52);                       // highlighter on the DA line
  BSTAMP(2.4,99,1700,1280,'नोंदणी<br>आवश्यक',{w:430,size:66});
  BSTRING(3.0,[1820,700],[2380,905],{hold:3});                // DA -> PAAA, camera rides it
  BMARK('ring',4.2,99,2380,1330,560,110);                     // ring the PAAA line
  BSTAMP(6.2,99,1660,2420,'✓ नोंदणीकृत',{w:470,size:66,col:'#1f7a4d',rot:-6});
  BCOUNT(7.7,99,1550,3080,0,4,v=>v+' कागद',{size:150});
  // camera: one continuous move. Land ~0.3 s after each hero appears.
  SHOT(0,720,1040,1.35,-2,{rad:500,dim:.4});
  SHOT(.45,760,1050,1.25,-1.5,{rad:520,dim:.4});
  SHOT(.7,1150,1050,.55,-1,{rad:900,dim:.3});
  SHOT(1.35,1520,1060,1.25,-1.2,dim);
  SHOT(2.75,1540,1080,1.3,-.6,dim);                          // hold (two keys close, slightly apart)
  SHOT(3.2,1900,1050,.82,.5,{rad:700,dim:.4});
  SHOT(3.75,2370,1250,1.25,1,dim);
  SHOT(4.95,2380,1265,1.3,1.2,dim);
  SHOT(5.75,1530,2290,1.25,-.4,dim);                          // whip down to Index II (auto swoosh)
  SHOT(6.6,1540,2310,1.28,-.2,dim);
  SHOT(7.7,1550,1650,.38,0,wide);                             // pull back: composed board
  SHOT(9,1550,1660,.39,0,wide);
  // screen-fixed title (not on the board)
  A({t0:7.9,t1:99,x:540,y:330,w:900,enter:'up',float:0,z:650,sfx:'pop',sfxv:.4,
     html:'<div style="text-align:center"><span style="display:inline-block;background:#fff;color:#1d2433;font:800 58px/1 P;padding:20px 34px 14px;border-radius:999px;box-shadow:0 14px 30px rgba(0,0,0,.35)">हे 4 कागद पाहिलेत?</span></div>'});
}
