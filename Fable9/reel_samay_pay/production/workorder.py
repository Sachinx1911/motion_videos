"""Writes production/WORK_ORDER.md: the user's step-by-step Flow work order (made by hand), built from shots.json."""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); d = json.load(open(os.path.join(H, "shots.json"), encoding="utf-8"))
REFN = {"RAVI": "RAVI.png", "MAA": "MAA.png", "KAKA": "KAKA.png", "LANDLORD": "LANDLORD.png", "DOCTOR": "DOCTOR.png"}
def refs(r):
    out = []
    for x in r:
        k = x.split()[0]
        out.append(REFN.get(k, f"{k}.png") + ("" if x == k else f" ({x[len(k):].strip(' ()')})"))
    return ", ".join(out)
o = ["# समय Pay Ep1: सरांसाठी Work Order (Flow मध्ये हाताने)", "",
 "**सगळ्या files इथे ठेवा:** `reel_samay_pay/production/incoming/` (नाव खाली दिल्याप्रमाणे). मी तिथून घेऊन storyboard मध्ये लावेन.", "",
 "**सगळ्यासाठी नियम:**",
 "- Prompt पूर्ण copy करून paste करा. काहीही बदलू नका.",
 "- Image साठी: Nano Banana 2.1, आकार **16:9 (landscape)**. Character sheet ला कोणताही आकार चालेल.",
 "- Video साठी: **Frames** mode, Omni 1.2 Flash, 720p, x1, 16:9. Download **1080p (upscaled)**.",
 "- References: **+** दाबून खाली सांगितलेल्या images जोडा (जास्तीत जास्त 3).",
 "- प्रत्येक टप्प्यानंतर मला सांगा. मी तपासून storyboard अपडेट करतो, आणि OK झाल्यावरच पुढचा टप्पा करायचा.", "",
 "---", "", "## टप्पा 1: Character sheets (5 images, प्रत्येकी x4 → तुम्ही 1 निवडा)", ""]
for k, p in d["chars"].items():
    o += [f"### {k}  → save as `{k}.png`", "", "Reference: काहीही नाही.", "", "```", p, "```", ""]
o += ["## टप्पा 2: Location plates (7 images, प्रत्येकी x2 → 1 निवडा)", ""]
for k, p in d["locs"].items():
    o += [f"### {k}  → save as `{k}.png`", "", "Reference: काहीही नाही.", "", "```", p, "```", ""]
o += ["## टप्पा 3: Storyboard keyframes (28 images, 16:9)", "",
      "प्रत्येक shot ची पहिली frame. टप्पा 1 आणि 2 मध्ये निवडलेल्या images reference म्हणून जोडा.", ""]
for s in d["shots"]:
    o += [f"### {s['id']}: {s['beat']}  → save as `{s['id']}.png`", "",
          f"- **References जोडा:** {refs(s['refs'])}", f"- **तपासा:** {s['start']}", "", "```", s["image_full"], "```", ""]
o += ["## टप्पा 4: Videos (storyboard OK झाल्यावरच)", "",
      "प्रत्येक shot: **Frames** → First frame = त्या shot ची keyframe image (टप्पा 3). Duration खाली दिली आहे.", ""]
for s in d["shots"]:
    o += [f"### {s['id']}: {s['beat']}  → {s['clip']} s → save as `{s['id']}.mp4`", "",
          f"- **शेवटी असं असायला हवं:** {s['end']}", "", "```", s["video_full"], "```", ""]
open(os.path.join(H, "WORK_ORDER.md"), "w", encoding="utf-8").write("\n".join(o)); print("ok", len(o))
