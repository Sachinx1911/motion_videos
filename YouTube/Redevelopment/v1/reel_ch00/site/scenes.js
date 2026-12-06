// Ch 0 hook - PLACEHOLDER (engine / Studio 16:9 test). Real scenes come after the look is chosen.
function buildScenes(){
  A({t0:0,t1:60,x:W/2,y:H/2-60,w:1500,enter:'fade',din:.4,float:0,html:`<div style="font:800 110px/1.15 P;text-align:center">रीडेव्हलपमेंट म्हणजे <span style="color:#E9C46A">नेमकं काय?</span></div>`});
  A({t0:Q('आज या एकाच')-.12,t1:60,x:W/2,y:H/2+200,w:1500,enter:'up',float:0,html:`<div style="font:500 48px/1.3 P;text-align:center;opacity:.8">16:9 engine test · 1920 x 1080</div>`});
}
