// stub: tools/make_cues_js.py replaces this file after the voice
const SW=[];const WT=[];
// time of the k-th occurrence of a phrase (script words), optionally only after time `after`
function Q(ph,after=-1){const p=ph.split(/\s+/).map(w=>w.replace(/[^\u0900-\u097FA-Za-z0-9]/g,'')).filter(Boolean);for(let i=0;i<=SW.length-p.length;i++){if(WT[i]<after)continue;if(p.every((w,k)=>SW[i+k]===w))return WT[i]}throw new Error('cue not found: '+ph)}
