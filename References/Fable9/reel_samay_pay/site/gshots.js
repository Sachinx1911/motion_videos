/* Green-screen phone shots: UI screen composited into a Flow clip of a hand holding a green-screen phone.
   g = clip name (tools/gkey.py -> site/a/g/<g>/), off = start offset in the clip in seconds (default: continues after
   the previous shot on the same clip), rate = clip playback speed (default: slowed to fit, min .6), k = quad scale (UI a bit
   larger than the green so no fringe shows). Shots without an entry, or whose clip is not keyed yet, use the full-frame UI. */
window.GSHOT={
 ui_sms:{g:'B01'}, ui_install:{g:'B01'},
 ui_pay:{g:'B02'},
 ui_clock:{g:'B03'}, ui_balance:{g:'B03'},
 ui_rent:{g:'B04'},
 ui_missed:{g:'B05'}, ui_msg:{g:'B05'},
 ui_bank:{g:'B06'},
 ui_confirm:{g:'B07'},
 ui_maa:{g:'B08'}, ui_transfer:{g:'B08'},
};
/* load each clip's quad data (window.GQ[g]); a missing file just leaves the shot on the fallback path */
[...new Set(Object.values(GSHOT).map(o=>o.g))].forEach(g=>document.write(`<script src="a/g/${g}/quad.js" onerror="0"><\/script>`));
