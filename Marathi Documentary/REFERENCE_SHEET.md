# Reference sheet: video कोणत्या भाषेत, कोणत्या फाईलमध्ये, काय बदलायचं

## 1. कोणती भाषा आणि tool काय करतं

| भाषा / tool | काम | कुठे |
|---|---|---|
| **HTML** | फक्त एक रिकामं पान आणि त्यात एक canvas (चित्र काढण्याचा फलक, 1920×1080) | `.html` फाईलच्या सुरुवातीच्या 10 ओळी |
| **JavaScript (JS)** | **मुख्य भाषा.** सीन, आकार, रंग, हालचाल, camera, text सगळं JS मध्ये लिहिलेलं असतं | त्याच `.html` फाईलमध्ये, `<script>` च्या आत |
| **Canvas 2D** | JS मधली चित्र काढण्याची पद्धत: रेषा, त्रिकोण, वर्तुळ, gradient, text. Flat look यानेच बनतो | `ctx.fillRect`, `ctx.arc`, `ctx.lineTo`... |
| **Three.js** | खऱ्या 3D साठी (आपण 3D storyboard मध्ये वापरलं होतं, आता वापरत नाही) | `storyboard3d.html` |
| **explainer-video engine** | तयार साधनं: `ExplainerStage` (canvas, वेळ, मराठी text नीट दाखवणं), `motion.js` (noise, smoothstep), render | `C:/Users/Sachin Laptop/.cache/doorlessai/explainer-video/core/` |
| **Node.js** | Render: browser पडद्यामागे उघडून प्रत्येक frame चा फोटो घेतो | `core/render/render-video.mjs` |
| **ffmpeg** | फोटो जोडून MP4 बनवणं, त्यात आवाज जोडणं, आवाजाची पातळी (-15 LUFS) | command line |
| **Python** | आवाजातल्या शब्दांची वेळ काढणं (faster-whisper), चित्रांची कामं (watermark, contact sheet) | छोटे scripts |
| **AI चित्र** (फक्त मिश्रण look) | Google Flow (Nano Banana) मध्ये फोटोसारखी पार्श्वभूमी. **अक्षरं नाहीत** | `reel_sahyadri/plates/*.jpg` |

**थोडक्यात:** HTML म्हणजे फलक, JavaScript म्हणजे चित्रकार, Node आणि ffmpeg म्हणजे कॅमेरामन, आणि Python म्हणजे मदतनीस.

## 2. Flow (एक सीन स्क्रीनवर कसा येतो)

```
script.md  →  vo.mp3 (ElevenLabs)  →  Whisper: कोणता शब्द कोणत्या सेकंदाला
                                              ↓
        index.html (JavaScript): सीनची यादी + प्रत्येक सीनचं function
                                              ↓
  stage.start(t) : प्रत्येक frame ला (1 सेकंदात 30 वेळा) विचारतं, "आत्ता t सेकंद, कोणता सीन?"
                                              ↓
  1. सीन निवड → 2. camera (zoom/pan) → 3. सीनचं function चित्र काढतं (थर 1-4)
           → 4. camera शिवाय text (शीर्षक, caption) → 5. सीनमधील अंधार/fade
                                              ↓
  render-video.mjs : प्रत्येक frame चा फोटो → ffmpeg → MP4 → आवाज + music → final.mp4
```

## 3. फाईलचा नकाशा (उदा. `reel_sahyadri/explainer/demo_flat.html`)

| ओळ | नाव | काय बदलतं |
|---|---|---|
| 14 | `FontFace` | मराठी font (Mukta = caption, Tiro = शीर्षक) |
| 17 | `C = {...}` | **सगळे रंग**: basalt, green, saffron (भगवा), sea, desh... |
| 20 | `D`, `N` | एका सीनचे सेकंद, सीनची संख्या |
| 28 | `T()` | सगळा text कधी आणि कसा येतो (fade, वर सरकणं) |
| 30 | `cap()` | **खालचं caption**: आकार, रंग, पट्टी |
| 36 | `chip()` | वरचं "भाग 1 · जन्म" |
| 37 | `sky()` | आकाशाचे रंग |
| 38 | `ridge()` | डोंगररांग (उंची, लाटा, रंग) |
| 43 | `grain()` | जुन्या फिल्मसारखे कण |
| 44 | `mist()` | धुकं (किती, किती दाट, वेग) |
| 45 | `fort()` | किल्ला (तटबंदी, बुरुज) |
| 50 | `flag()` | भगवा झेंडा (आकार, फडकणं) |
| 55 | `act1()` | सीन: जन्म (लाव्हा) |
| 79-87 | `MX/MY`, `act2()` | सीन: नकाशा (रेखांश, अक्षांश → स्क्रीनवरची जागा) |
| 116 | `act3()` | सीन: नाणेघाट |
| 140 | `act4()` | सीन: रायगड |
| 157 | `act5()` | सीन: वेढा |
| 176 | `act6()` | सीन: कास |
| 196 | `CAM` | **camera**: प्रत्येक सीनसाठी `[सुरुवातीचा zoom, शेवटचा zoom, x फोकस, y फोकस]`; 0.5 म्हणजे मध्य |
| 197 | `stage.start` | मुख्य loop: सीन, camera, text, अंधार |

पूर्ण video मध्ये (`index.html`) याच रचनेची फाईल असेल, फक्त सीन जास्त. सीनची यादी (वेळेसह) फाईलच्या खाली असेल.

## 4. मला बदल कसा सांगायचा (सर्वात अचूक पद्धत)

```
वेळ: 2:35
सीन: रायगड (किंवा act4)
थर: झेंडा / आकाश / text / camera / रंग
काय: झेंडा 30% मोठा, जास्त फडकू दे
```
- "**सगळीकडे**" म्हटलं तर मी साधन बदलेन (उदा. `cap()`), आणि सगळ्या video मध्ये बदल होईल.
- "**फक्त इथे**" म्हटलं तर फक्त त्या सीनमध्ये बदल होईल.
- रंग सांगायचा असेल तर नाव किंवा code द्या (उदा. `#E8912B`), किंवा reference चित्र द्या.
- Camera: "zoom in / zoom out / डावीकडून उजवीकडे / किल्ल्यावर थांब".

## 5. Reference चित्र कसं द्यायचं
- कोणतंही चित्र (screenshot, Pinterest, AI) chat मध्ये पाठवा आणि सांगा **त्यातलं काय घ्यायचं**: रंग / रचना / प्रकाश / वस्तू.
- ते मी `Marathi Documentary/references/` मध्ये ठेवतो.
- Flat look साठी: त्यावरून मी code ने आकार आणि रंग बनवतो.
- मिश्रण look साठी: ते चित्र Flow ला reference म्हणून देतो.

## 6. ChatGPT / Gemini ला काय सांगायचं

### (अ) फोटोसारखी पार्श्वभूमी (मिश्रण look) हवी असेल तर
```
Photo-real cinematic 16:9 landscape, 1920x1080 or larger.
Subject: <उदा. Raigad fort on a basalt cliff, Sahyadri, Maharashtra, at sunset>.
Composition: <उदा. fort on the left third, sun low on the right, valley mist below>.
Keep <उदा. the upper right sky> empty and calm for a title.
Golden hour, natural colours, documentary film still, highly detailed.
NO text, NO letters, NO logos, NO watermark, no people's faces.
```
जमल्यास चित्र **2720×1530 PNG** मध्ये मिळवा. मग ते `reel_sahyadri/plates/` मध्ये ठेवा आणि मला नाव सांगा. मराठी text मी code ने टाकेन.

### (आ) Code ने एखादा सीन बनवायचा असेल तर
```
Write ONE JavaScript function for an HTML5 Canvas 2D scene, 1920x1080.
Rules:
- Signature: function actX(){ ... }  using globals: ctx (CanvasRenderingContext2D), W=1920, H=1080,
  lt = seconds since this scene started (0..6), gt = global seconds.
- Draw back to front: sky gradient, far ridges, main object, moving details.
- Animate only with lt/gt (no setInterval, no requestAnimationFrame, no Math.random — use a seeded rng).
- No text at all (text is added separately).
- Flat painted style, palette: basalt #2B2E2F, green #3F7D4E/#6FA35C, laterite #B5562F,
  saffron #E8912B, sea #2F7C8C, paper #F3EAD8, desh #DCC59A. No purple.
Scene: <उदा. Sinhagad at night, rope climbing the cliff, torches flickering>.
```
तयार झालेलं function मला द्या. ते मी फाईलमध्ये बसवतो, आणि render करून readcheck चालवतो.

**महत्त्वाचे नियम:** `Math.random` वापरायचा नाही (प्रत्येक render सारखाच यायला हवा), text AI कडून घ्यायचा नाही, आणि जांभळा रंग वापरायचा नाही.

---

## 7. Claude video कसे बनवतो (सर्वसाधारण, कोणत्याही प्रोजेक्टसाठी)

Claude स्वतः थेट video "काढत" नाही. तो **code लिहितो किंवा tools चालवतो**, आणि त्यातून video बनतो. त्याच्या 4 पद्धती आहेत:

| # | पद्धत | कसं चालतं | कधी वापरतो | खर्च |
|---|---|---|---|---|
| **1** | **Code ने animation** (आपला मुख्य मार्ग) | Claude JavaScript लिहितो → browser मध्ये canvas वर चित्र → प्रत्येक frame चा फोटो → ffmpeg → MP4 | explainer, नकाशे, infographic, motion graphics, text, reels | 0 (फक्त computer) |
| **2** | **AI चित्र + code** (मिश्रण) | Flow / Higgsfield कडून चित्र → Claude code ने हालचाल + text वर टाकतो | डॉक्युमेंटरी, फोटोसारखा look हवा तेव्हा | चित्र: Flow 0, Higgsfield credits |
| **3** | **AI video clip** | Flow (Veo / Omni), Higgsfield, vidIQ ला prompt किंवा पहिली frame देऊन clip बनवणं | खरी हालचाल: माणसं चालणं, पाणी, camera fly-over | credits (Flow: 10 सेकंदाला साधारण 30) |
| **4** | **खरा footage edit** | तुमचा video किंवा फोटो → ffmpeg ने कापणं, जोडणं, subtitle, music | तुमच्याकडे shooting असेल तेव्हा | 0 |

### Code ने animation बनवण्याची पद्धत (पद्धत 1) टप्प्याटप्प्याने
1. **Engine निवडतो:**
   - आपला SRS engine (`SRS Dwell/Reels/engine`)
   - explainer-video skill (133 styles, Canvas / Three.js)
   - किंवा Remotion (React)
   - सगळ्यांची कल्पना एकच आहे: **वेळ t दिली की त्या क्षणाचं चित्र काढणारा code**.
2. **Script → सीन:** प्रत्येक वाक्याला एक दृश्य ठरवतो.
3. **सीनचा code लिहितो:** आकार (त्रिकोण, वर्तुळ, path), रंग, आणि वेळेनुसार हालचाल (`lerp` म्हणजे A ते B, `smoothstep` म्हणजे हळू सुरू, हळू थांब, `noise` म्हणजे नैसर्गिक डुलणं).
4. **तपासणी:** मधल्या frames चे फोटो (contact sheet) घेऊन मी पाहतो. Readcheck text कापला जात नाही ना हे तपासतो.
5. **Render:** headless browser (Puppeteer) → PNG frames → ffmpeg (libx264) → MP4.
6. **आवाज:** ElevenLabs आवाज → Whisper ने शब्दांची वेळ → captions आणि सीन त्याच वेळेला → music आणि SFX → loudnorm.

### AI video clip बनवण्याची पद्धत (पद्धत 3)
1. Prompt: काय दिसतं, camera हालचाल, प्रकाश, आणि "no text".
2. पर्यायाने पहिली किंवा शेवटची frame (चित्र) देतो, म्हणजे रचना आपल्या हातात राहते.
3. Tool clip बनवतं (4-15 सेकंद). मी ती उतरवतो आणि ffmpeg ने जोडतो.
4. Text आणि captions नेहमी code किंवा ffmpeg ने टाकतो. AI ला अक्षरं काढू देत नाही, कारण मराठी चुकतं.

### या computer वर Claude कडे असलेली tools
- **Code / render:** Node.js, Python, ffmpeg, explainer-video skill, SRS engine
- **AI चित्र / video:** Google Flow (`flow_generate`), Higgsfield, vidIQ
- **आवाज:** ElevenLabs (तुम्ही बनवता), faster-whisper (GPU)
- **Browser:** preview आणि तपासणीसाठी

### तुम्ही Claude ला (किंवा ChatGPT ला) video मागताना काय द्यायचं
1. **काय:** विषय, लांबी, आकार (16:9 / 9:16), भाषा
2. **पद्धत:** code animation / AI चित्र + code / AI clip / footage edit
3. **Look:** reference चित्र किंवा video, आणि रंग
4. **आवाज:** स्वतःचा `vo.mp3` की AI आवाज
5. **तपासणी:** कोणत्या टप्प्यावर थांबून दाखवायचं (script / storyboard / final)
