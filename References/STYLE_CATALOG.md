# STYLE CATALOG - explainer-video engine (all 132 styles)

Shared reference for every project (SRS Dwell, Marathi Documentary, Asli Tasveer, Fable 9). Built 16 Dec 2026 from the engine's `styles/INDEX.md`, each `style.json` and the card thumbnails. Read this instead of re-reading the engine.

## How to use

- Engine root (read-only, never edit): `EXPLAINER_ROOT = C:\Users\Sachin Laptop\.cache\doorlessai\explainer-video`
- One style = `styles/<slug>/STYLE.md` (shot design, colours, type, camera, 16:9 + 9:16 safe areas), `styles/<slug>/style.json` (palette, tech, best-for) and `styles/<slug>/demo/index.html` (the working demo stage to copy patterns from). Thumbnail: `docs/cards/<slug>.webp`.
- Every one of the 132 styles lists `supports: 16:9, 9:16` in style.json, so the "9:16" column is "yes" everywhere; the column below says how well it *reads* vertically (ok / tight = wide maps or side-by-side layouts need re-blocking).
- Grep, do not read whole: `grep -n "Color, light" -A 12 styles/<slug>/STYLE.md`.
- Many styles imitate a named YouTube channel closely (column "Ref"). For our videos, adapt: our own palette, Marathi/Hindi type, our own hero objects. Never copy the channel's logo, title cards or characters.
- Our hard rules still win over any style: no case-board/corkboard, no curtain transition, no purple, no dark maroon background, no flat 2D map for SRS, orange only for marking, fresh look per reel (check looks_log last 3).
- Windows readcheck (from `Marathi Documentary/reel_sahyadri/look.md`): `node core/render/readcheck.mjs ...` does nothing on Windows (its `import.meta.url === file://argv[1]` check fails). Call `runReadcheck()` via `node --input-type=module -e`, and map `python3` -> `python` (WindowsApps python3 has no numpy) with `syncBuiltinESMExports`.

Contact sheets (card thumbnail + slug, one per category):
[01 Product](style_catalog/cat_01.jpg) · [02 Viral Shorts](style_catalog/cat_02.jpg) · [03 AI/Tech](style_catalog/cat_03.jpg) · [04 Investigations](style_catalog/cat_04.jpg) · [05 Money & Maps](style_catalog/cat_05.jpg) · [06 How Things Work 3D](style_catalog/cat_06.jpg) · [07 Mindset & Books](style_catalog/cat_07.jpg) · [08 Cinematic Craft](style_catalog/cat_08.jpg)

Counts: 01 = 10, 02 = 11, 03 = 18, 04 = 14, 05 = 31, 06 = 33, 07 = 9, 08 = 6 (total 132).

Project codes: **SRS** = SRS Dwell Marathi real-estate reels 9:16 · **Doc** = Marathi Documentary 16:9 + Shorts · **Asli** = Asli Tasveer Hindi 16:9 everyday-economics · **Fable** = Fable 9 3D/clay "you" story · **—** = not for us.

---

## गरजेनुसार निवड (Pick by need)

| गरज | सर्वात योग्य styles |
| --- | --- |
| **नकाशा / मार्ग** (उंच-सखल, तिरका नकाशा; flat 2D नको) | `spotlight-map-flyover`, `vox-halftone`, `geopolitics-chokepoint`, `metro-line-growth`, `empire-territory-timelapse`, `polymatter-vector-econ` |
| **डोंगर / भूगोल / घाट** (Sahyadri) | `vox-halftone`, `spotlight-map-flyover`, `macmave-3d-mystery`, `geo-puzzle-diagram`, `siege-fortress-diagram` |
| **इतिहास / किल्ले / लढाई** | `siege-fortress-diagram`, `battle-map-tactics`, `epichistory-3d-campaign`, `heritage-architecture-walk`, `bazbattles-war-parchment`, `nation-animated-chronicle` |
| **आकडे / तुलना** | `kinetic-data-poster`, `stat-chart-race`, `realdata-3d-columns`, `wealth-scale-skyscraper`, `empire-rank-timeline`, `side-hustle-scoreboard` |
| **पैशाचं गणित** (EMI, खर्च, कर, व्याज) | `receipt-expose-scroll`, `wealth-compounding`, `inflation-basket-shrink`, `rich-vs-broke-cashflow`, `macro-cycle-clock`, `api-cost-showdown` |
| **कायदा / कागदपत्रं** (RERA, करार, नोंदणी) | `quote-highlighter-reel`, `military-toe-cards`, `social-thread-viral`, `token-senate-diagram`, `finance-diorama-3d` |
| **3D वस्तू / इमारत रचना** | `hoog-3d-monolith`, `civic-infra-exploded`, `structural-load-sketch`, `machine-cutaway-3d`, `system-arch-iso`, `heritage-architecture-walk` |
| **Hook / countdown / quiz** | `viral-retention-hook`, `quiz-countdown-hook`, `kinetic-stomp-drums`, `satire-punch-explainer`, `day30-challenge-tracker` |
| **दोन पर्यायांची तुलना** (A vs B) | `old-vs-new-workflow`, `before-after-ux-slider`, `rich-vs-broke-cashflow`, `split-timeline-heist`, `local-vs-cloud-stack` |
| **Product / app / website** | `iphone-spatial-reel`, `saas-spatial-tour`, `bento-keynote`, `product-hunt-teaser`, `pricing-tier-magnet` |
| **गोष्ट / पात्र** (character story) | `clean-vector-explainer`, `infographics-flat-motion`, `oversimplified-history-stage`, `stick-qa-history`, `evolution-agent-blobs`, `ai-risk-creature-fable` |
| **अंतराळ / विज्ञान** | `kurzgesagt-cosmos`, `astrum-space-odyssey`, `cosmos-ambient-odyssey`, `science-scale-journeys`, `engineering-force-diagram` |

---

## 01 · Product & App Showcases (10)

| slug | look (what you see) | best topics | 9:16 | fits | caution |
| --- | --- | --- | --- | --- | --- |
| `macbook-3d-showcase` | 3D laptop opens on porcelain turntable, daylight studio, warm white + blue screen | SaaS / dev tool launch | ok | — | SaaS-only |
| `saas-spatial-tour` | tilted frosted-glass app UI in 3D space, animated cursor, ⌘K modal, cream + blue | B2B product tour | ok | SRS (app/portal walkthrough e.g. MahaRERA site) | SaaS look, needs re-skin |
| `iphone-spatial-reel` | 3D phone on warm cyclorama, swipeable cards, Dynamic Island waveform | mobile app promo | good | SRS (app/calculator promo) | pink accent |
| `spatial-command-k` | aurora mesh-gradient behind frosted search bar, keycaps, deploy pulse | dev / CLI tools | ok | — | SaaS-only |
| `github-3d-skyline` | isometric night city of emerald bar-towers, drone fly-through | GitHub year recap | ok | — | dark navy bg, SaaS-only |
| `bento-keynote` | daylight Apple-style bento tile grid, macro dives into tiles, gold + blue | spec summaries, feature walls | ok | SRS (project amenity / spec summary) | — |
| `product-hunt-teaser` | before/after contrast, 3D card flip, split-flap digits, terracotta + brass | launch-day teaser | ok | SRS (project launch teaser) | — |
| `before-after-ux-slider` | one screen, laser handle wipes clutter away, glass + brass | before/after redesign | ok | SRS (old vs redeveloped building), Asli | — |
| `pricing-tier-magnet` | three glass plan cards orbit a switch, silver beads into gold collector | plan / tier comparison | ok | SRS (1BHK/2BHK/3BHK price tiers) | — |
| `founder-mrr-milestone` | sapphire ledger, stone stair treads climbing to gilded arch, light blue | milestone growth | ok | SRS (price growth over years) | — |

## 02 · Viral Shorts & Countdowns (11)

| slug | look (what you see) | best topics | 9:16 | fits | caution |
| --- | --- | --- | --- | --- | --- |
| `kinetic-stomp-drums` | full-bleed colour inversions, beat-synced type slams, lime/black/pink | fast teaser, hook | great | SRS (hook only) | pure type, no story |
| `social-thread-viral` | 3D-angled social post thread + chat excerpts, highlight zoom, paper daylight | viral post / WhatsApp forward breakdown | great | SRS (WhatsApp rumour vs fact) | — |
| `year-wrapped-recap` | Memphis ribbons, rolling odometers, ranked highlights | yearly recap | great | — | deep purple bg (#1E0038): banned |
| `satire-punch-explainer` | black bg, stick figure, hand-lettered punchlines, toppling dominoes | satire science | ok | — | imitates The Angry Explainer; black bg |
| `quiz-countdown-hook` | daylight 3D puzzle, brass metronome 5-s countdown, ceramic vessels | quiz / guess-it hook | great | SRS (guess the price/area quiz) | — |
| `receipt-expose-scroll` | adding machine prints a long thermal receipt, hand-drawn circles on fees | itemized cost breakdown | great | SRS (flat cost: stamp duty, GST, registration), Asli (chai/auto cost) | dark plum bg (#211D22) - swap to light |
| `day30-challenge-tracker` | 3D oak frame of 30 flip tiles (wood/gold) stamped day by day, concrete daylight | 30-day / step tracker | ok | SRS (process steps, timeline), Asli | — |
| `quote-highlighter-reel` | open clothbound book, page flattens, two-colour pull-quote highlight | quote / clause highlight | great | SRS (legal clause from Act), Doc (quote from bakhar) | dark brown bg |
| `viral-retention-hook` | 3-s pattern-interrupt: limestone cutaway, drop jumps back up, question card | opening hook | great | SRS, Doc Shorts | — |
| `casually-minimal-doodle` | white bg, crooked black marker stick man, deadpan stare, stepped chart | workplace satire | ok | Asli (light humour) | imitates Casually Explained |
| `infographics-flat-motion` | bold flat characters, teal/mustard, rigged people in city scenes | economics, policy stories | ok | Asli, SRS (buyer story) | imitates The Infographics Show |

## 03 · AI Workflows & Tech Reviews (18)

| slug | look (what you see) | best topics | 9:16 | fits | caution |
| --- | --- | --- | --- | --- | --- |
| `agent-swarm-orch` | dark slate, 180 polyhedra, orchestrator fans tasks to 6 panes | multi-agent AI | ok | — | dark, SaaS-only |
| `cinema-code-diff` | brass rail bench, ejecting iron sorts, flamegraph collapse | code refactor | ok | — | dev-only |
| `cli-terminal-launch` | frosted terminal over aurora desktop + preview window | CLI launch | ok | — | dev-only |
| `llm-transformer-3d` | black bg, 3B1B colours, token matrices + attention tubes | AI maths | ok | — | imitates 3Blue1Brown; black |
| `system-arch-iso` | white diagram board, isometric servers, request paths, mint/sky | system flows | ok | SRS (process flow: CIDCO lottery, approvals) | — |
| `algorithm-manim-canvas` | violet ink, two search fronts, shortest path | route algorithms | ok | — | purple palette: banned |
| `intuitive-3d-physics` | black bg, primary-colour arrows, gold circuit, Phong shading | electricity physics | ok | — | black bg |
| `kinetic-data-poster` | navy poster, illustrated charts, area-scaled symbols, red/yellow | stats, results | good | SRS (sales / price data), Asli | navy bg - swap to fresh navy only |
| `stat-chart-race` | white, colourful bar race over years, pictograms | rankings over time | ok | SRS (city price ranking), Doc | — |
| `ai-risk-creature-fable` | screen-print cel 3D silhouettes, dark plum, red + cream | thought-experiment fable | ok | Fable (story tone) | dark maroon/plum: banned for SRS |
| `ai-automation-pipeline` | marbles through brass gates and glass prism, gold stream, concrete daylight | pipeline / funnel | ok | SRS (loan approval funnel) | — |
| `old-vs-new-workflow` | twin brass rails, tangled pipe vs straight line, daylight concrete | old way vs new way | ok | SRS (old process vs online), Asli | — |
| `prompt-to-profit-loop` | nested gimbals, brass + cobalt, marble plinth, flywheel | one idea -> many outputs | ok | — | abstract |
| `side-hustle-scoreboard` | light blue, telescoping titanium columns, ranked score sheet | ranked comparison | good | SRS (5 nodes / areas ranked), Asli | — |
| `api-cost-showdown` | brass balance scale, crystal wafer, line items | cost A vs B | ok | SRS (rent vs buy), Asli | — |
| `local-vs-cloud-stack` | CNC aluminium box vs cloud isosurface, oak | two architectures | ok | — | tech-only |
| `tool-stack-blueprint` | dark blue axonometric, 4 exploded glass plates, cyan/lime | layered stack | ok | SRS (layers of a deal: land/FSI/TDR) | lilac accent; dark |
| `branch-hardware-3d` | dark grey, 3D PCB and chip cutaway down to transistor | chip internals | ok | — | imitates Branch Education |

## 04 · Investigations, Scams & True Crime (14)

| slug | look (what you see) | best topics | 9:16 | fits | caution |
| --- | --- | --- | --- | --- | --- |
| `coldfusion-empire` | dark navy macro 3D, film grain, CRT, cinematic | tech company history | ok | Doc (dark mood parts) | dark; imitates ColdFusion |
| `vox-halftone` | satellite relief map with elevation, yellow highlighter strips, paper print, white-bordered photo inset | geography, urban planning | good | **Doc** (Sahyadri relief), **SRS** (area/location reels) | plum studio bg (#231425) - swap; imitates Vox |
| `magnates-corkboard` | evidence corkboard, red yarn, pins, tungsten lamp | scam investigation | ok | — | **corkboard = banned for SRS**; dark |
| `split-timeline-heist` | two synced orthographic views, one clock, figure + car paths meet | parallel timelines | tight | SRS (two buyers, same flat), Doc | — |
| `sunnyv2-rise-fall` | black bg, vector portrait, hand-lettered headlines, subscriber curves | rise and fall stories | ok | — | black, creator topics |
| `aviation-blackbox-radar` | navy radar sweep, banked jet, black-box timeline | crash reconstruction | ok | — | dark navy |
| `fern-3d-crime-room` | noir isometric 3D maquette, vault, route on floor plan | spatial investigation | ok | SRS (flat layout walk, floor plan) | dark noir; near "dollhouse" we used |
| `ponzi-pyramid-collapse` | glass pyramid with gold rims, banknotes, red/white | Ponzi / scam money flow | good | SRS (builder fraud / chit fund), Asli | red heavy |
| `dayone-docu-essay` | monochrome ink silhouettes on black, crimson marker, clock | personal essay | ok | — | black/dark |
| `aviation-design-chronicle` | 3D airliner cutaway, polar route, teal night | engineering history | ok | — | dark |
| `kento-bento-blueprint` | paper-cut ink portraits, architectural cutaway, ochre on dark | heist / mystery | ok | Doc | paper cut-out used by Asli; dark plum |
| `lemmino-noir-dossier` | dark minimal, plaster architecture 3D, single red mark | historical mystery | ok | Doc (mystery segment) | dark; imitates LEMMiNO |
| `epichistory-3d-campaign` | painted storm clouds, 3D fleet, painted chart, cel characters | ancient campaigns | ok | **Doc** (Maratha navy, battles) | purple/maroon tones in palette - re-grade |
| `macmave-3d-mystery` | night 3D mountain lake, helicopter searchlight, volumetric light | night mystery, terrain | ok | Doc (night fort/ghat scene) | very dark blue |

## 05 · Business, Money & Global Maps (31)

| slug | look (what you see) | best topics | 9:16 | fits | caution |
| --- | --- | --- | --- | --- | --- |
| `3d-globe-network` | 3D globe, ocean shader, cable cutaway, orbit | global networks | ok | — | dark navy |
| `geopolitics-chokepoint` | paper-textured 3D globe dives to tanker level, sand/teal, yellow marks | trade routes, straits | ok | Doc (sea trade, ports), SRS (port/JNPT) | imitates Johnny Harris |
| `wealth-compounding` | torn banknote, brass vault, Sankey ribbons, green + cream, condensed type | savings, compounding | good | SRS (home-loan EMI vs SIP), Asli | — |
| `macro-cycle-clock` | navy, extruded brass gear train, hand-lettered serif | cause-effect chain (rate -> EMI) | ok | SRS (repo rate -> EMI) | dark navy |
| `rich-vs-broke-cashflow` | two vector people, city parallax, one paycheck splits two ways | dual-path money | good | Asli, SRS | **purple bg (#60275F): banned** - re-colour |
| `inflation-basket-shrink` | torn newsprint headlines, gold coin, 3D grocery basket, yellow/black | inflation, price rise | good | **Asli**, SRS (price then vs now) | — |
| `spotlight-map-flyover` | 3D volcanic terrain, spotlight on one container, ship, crane, teal + gold | logistics, location flyover | good | **SRS** (node flyover), **Doc** (ghat terrain) | dark teal; imitates Wendover |
| `empire-territory-timelapse` | shaded relief map, orange spread from a depot, inset freight yard | expansion over time | ok | SRS (city growth), Doc | black bg; imitates RealLifeLore |
| `battle-map-tactics` | sculpted parchment 3D map, miniature army ranks, tactical arrows | battles | ok | **Doc** (Pratapgad, Umberkhind) | imitates Kings and Generals |
| `billion-dark-cinema` | black marble, gold chess pawn, falling sand, staircase | patience / wealth essay | ok | — | black/dark |
| `metro-line-growth` | light street atlas, coloured metro line grows station by station, km counter | metro, rail, roads | good | **SRS** (metro line, coastal road) | flat-ish map: keep it tilted/3D for SRS |
| `ops-room-track` | navy coast hillshade, radar-style unit tracks with GMT fixes | fleet movement | ok | Doc (naval) | dark |
| `military-toe-cards` | team cards with slots, vector vehicles, olive + cream print | org chart, inventory | ok | SRS (documents checklist cards) | dark green bg |
| `siege-fortress-diagram` | engraved map tilts into relief, fortress plan, cream/blue/green | sieges, forts | ok | **Doc** (Sinhagad, Janjira) | imitates SandRhoman |
| `naval-convoy-chart` | storm sea aerial then pencil route on wartime chart | convoy routes | ok | Doc | dark |
| `polity-year-morph` | dark flat atlas, coloured territories morph per year | border changes | tight | Doc (Maratha empire extent) | flat 2D map: banned for SRS |
| `empire-rank-timeline` | grey flat map + peak-area ranking bars | empire comparison | tight | Doc | flat map |
| `border-microcartography` | shaded world map, pin zooms into one twisted border | enclaves, odd borders | ok | Doc, SRS (plot boundary) | — |
| `geo-puzzle-diagram` | two matched relief maps (then vs now), boat + silt answer | coastline change | good | **Doc** (old Mumbai islands), SRS (reclaimed land) | imitates KhAnubis |
| `nation-animated-chronicle` | hinged 3D atlas on table, cut-out courtiers reach over it | national history | ok | **Doc** | maroon tone - keep bg light |
| `rise-fall-map-essay` | bold flat characters on pink, map colour wipe | treaties, territory | ok | Doc Shorts | flat |
| `ancient-civ-mapboard` | white bg, ink portraits, parchment atlas, sea routes | ancient history | ok | Doc (Satavahana, trade) | — |
| `token-senate-diagram` | engraved floor plan, square tokens vote, harbour plan | votes, factions | ok | SRS (society vote 51%), Doc | — |
| `flotilla-track-diagram` | midnight sea, white tracks, loss counter | naval timeline | ok | Doc | dark |
| `finance-diorama-3d` | moonlit multiplane cel diorama, engraved securities, Bombay boardroom | finance history | ok | Doc (Bombay history), SRS (old deals) | dark |
| `polymatter-vector-econ` | aerial cartography + foil product cut-out + price tags | retail pricing, delivery | good | **Asli**, SRS (location + price) | imitates PolyMatter |
| `realdata-3d-columns` | sky-blue 3D waterfront, flag-topped height columns above clouds | height / size compare | good | SRS (tower heights), Doc (fort heights) | — |
| `bazbattles-war-parchment` | crimson relief map, ivory portraits, gilded standards | campaigns | ok | Doc | **dark maroon bg**: never for SRS |
| `eastory-frontline-map` | flat atlas, front line moves day by day | front changes | tight | Doc | flat map |
| `geohistory-map-chronicle` | flat atlas, coloured states, border vanishes | border history | tight | Doc | flat + lilac/pink |
| `oversimplified-history-stage` | comic cut-out characters, map arrows, gags | history spoof | ok | Doc Shorts | imitates OverSimplified closely |

## 06 · How Things Work & 3D Cutaways (33)

| slug | look (what you see) | best topics | 9:16 | fits | caution |
| --- | --- | --- | --- | --- | --- |
| `blackhole-glsl` | GLSL ray-traced black hole, orange disk | astrophysics | ok | — | purple palette |
| `exploded-3d` | 3D compute node cutaway, section planes, cooling | hardware teardown | ok | — | near cut-section we used |
| `kurzgesagt-cosmos` | flat vector cosmos, bright cyan, cute characters | science stories | ok | Doc (science), Fable | purple accent; imitates Kurzgesagt |
| `bio-cellular-micro` | glossy organ to cell cutaway | anatomy | ok | — | medical |
| `wealth-scale-skyscraper` | 3D million-dollar cubes stacked over a city, Earth, rulers | big-number scale | good | **SRS** (crore project scale), Asli | dark bg |
| `dopamine-brain-spike` | black, blue synapse cutaway | psychology | ok | — | medical, dark |
| `clean-vector-explainer` | light blue flat vector, tiny runner, signal lines | habits, systems | good | Asli, Fable, SRS | — |
| `motorsport-crash-replay` | 3D race track, racing lines, impact freeze | race replay | ok | — | — |
| `heritage-architecture-walk` | 3D terracotta town, forum, dimension lines, roof rises truss by truss | heritage reconstruction | ok | **Doc** (Raigad, wada reconstruction), SRS (old building) | — |
| `amerra-medical-3d` | mint translucent anatomy | medical | ok | — | medical |
| `ancient-athens-3d` | 3D marble temple fly-over, pale sky | classical architecture | ok | Doc (temples, caves) | — |
| `astrum-space-odyssey` | deep space planet fly-by | planets | ok | — | dark |
| `cellular-bio-3d` | bioluminescent cells, maroon | biology | ok | — | maroon |
| `crash-physics-3d` | yellow coupe, tunnel, trajectory ribbon | vehicle physics | ok | — | — |
| `evolution-agent-blobs` | cute 3D blob creatures, food, generation chart | game theory, sims | ok | **Fable**, Asli | imitates Primer |
| `hoog-3d-monolith` | stylized 3D civil engineering, bridge, counterweights, dark slate | civil works | good | **SRS** (bridge, MTHL, coastal road, tower), Doc | dark - lift for SRS |
| `lesics-engineering-3d` | white studio, motor slides apart, copper | machines | ok | — | — |
| `science-scale-journeys` | silver aircraft over clouds, cosmic zoom out | aviation, scale | ok | — | — |
| `pharma-moa-whiteboard` | white board, marker-drawn organ, receptor | mechanisms | ok | Asli (whiteboard explain) | — |
| `machine-cutaway-3d` | black bg, yellow 3D machine (bulldozer), split cut | machinery | ok | SRS (construction machines, piling) | near cut-section; black |
| `engineering-force-diagram` | deep blue, pipe flow, equations, cross-sections | fluids, forces | ok | SRS (water pressure, pipeline) | dark |
| `civic-infra-exploded` | orthographic street diorama lifted to show cables/pipes | city utilities | good | **SRS** (under-road utilities) | near cut-section we used |
| `structural-load-sketch` | blue drafting board, retaining wall, load arrows, rotating cutaway | structures | good | **SRS** (redevelopment: why old building weak) | — |
| `industrial-flow-cutaway` | black, chrome plant cutaway, orange liquid | process plants | ok | — | black |
| `nautical-diagram-cutaway` | blue blueprint, ship hulls, waterline | ships | ok | Doc (Maratha navy ships) | — |
| `anatomy-orbit-tutorial` | grey studio, orbiting 3D shoulder | anatomy | ok | — | medical |
| `organ-physiology-anim` | white clinical, red blood cell vessel | anatomy | ok | — | medical |
| `clinical-procedure-3d` | teal surgical 3D | surgery | ok | — | medical |
| `cosmos-ambient-odyssey` | ambient galaxy particle drift | cosmic distance | ok | — | purple accent, dark |
| `speculative-ship-systems` | yellow/black starship cutaway, callouts | fiction ships | ok | Fable | — |
| `canon-ship-turntable` | 3D hangar turntable of a sci-fi tug | design critique | ok | Fable | dark |
| `globaldata-3d-scale` | dark studio, row of sculpted moons, sizes | size compare | ok | Doc (fort/peak compare) | black |
| `nasa-cosmos-sim` | NASA-style orbital sim | space science | ok | — | dark, lilac |

## 07 · Mindset, Psychology & Books (9)

| slug | look (what you see) | best topics | 9:16 | fits | caution |
| --- | --- | --- | --- | --- | --- |
| `domino-chain-3d` | daylight park, stone dominoes grow to 101 m | compounding, chain reaction | good | SRS (one delay -> chain), Asli, Fable | imitates Domino channel |
| `pareto-80-20-lever` | white, 3D lever, iron weights vs gold ball, hand lettering | 80/20, leverage | good | SRS (small down payment, big loan), Asli | — |
| `desktop-stickman-studio` | stick man fights cursor on a desktop | comedy, software | ok | — | imitates Alan Becker; purple-navy |
| `mindset-minimal-ink` | dark grey + cream ink line, red bell | everyday psychology | ok | — | dark grey |
| `stick-qa-history` | jointed stick figures, tricolour silhouette maps, blue | short history Q&A | good | **Doc Shorts** | imitates History Matters |
| `illustrated-civilization-story` | dark chalkboard, white hand-drawn ink, yellow accent | illustrated history | ok | **Doc** (Indus, Satavahana) | dark chalkboard |
| `domain-knowledge-poster` | pastel hand-lettered subject map poster | topic overview | ok | Doc (overview map of a topic), SRS (Navi Mumbai node map poster) | pastel lilac - avoid purple |
| `cgpgrey-stick-logic` | monochrome stick figures, paper texture | logic, voting | ok | SRS (society voting rules) | imitates CGP Grey |
| `schooloflife-vintage-collage` | vintage paper collage puppets, ochre | philosophy essays | ok | — | paper collage ~ Asli's cut-out |

## 08 · Cinematic Essays & Visual Craft (6)

| slug | look (what you see) | best topics | 9:16 | fits | caution |
| --- | --- | --- | --- | --- | --- |
| `quantum-fluid-shader` | dark iridescent liquid waves, silver beads | AI / brand launch | ok | — | dark, abstract |
| `swiss-kinetic` | Swiss grid, orange slabs, sliding grotesk type, cream | typography / manifesto | good | SRS (rules list, title cards) | orange slabs: our orange is marking only |
| `cyberpunk-glitch` | carbon HUD, RGB glitch, crimson core | security, GPU | ok | — | dark |
| `liquid-glass-manifesto` | gallery daylight, glass lenses, crimson + cobalt spheres, serif | luxury / design | good | SRS (premium project launch) | — |
| `teded-editorial-cutout` | storybook paper-cut, sage greens | natural history | ok | Doc (nature: Sahyadri forests) | paper cut-out used by Asli |
| `sports-telestrator` | green pitch 3D, freeze, drawn passing lanes | tactics | good | SRS (traffic / route tactic), Doc (battle tactic) | imitates Tifo |

## Added from the user's references

### `drone-battle-sim` - drone-view battle simulation (user's 3 references, 25 Dec 2026)
- Look: straight-down "aerial recon" camera, thousands of tiny soldiers, two live counters, REC / phase HUD, dark bands top and bottom, one unbroken shot, no voice, epic drums.
- Studies: [Cannae](../Maratha%20Battles/references/ref_best_work/ANALYSIS.md) (base method + our build recipe, read first) · [300](../Maratha%20Battles/references/ref_300/ANALYSIS.md) (small force, hero tag, day / night, hidden path) · [Helm's Deep](../Maratha%20Battles/references/ref_rohan/ANALYSIS.md) (fort siege, rain, explosion, sunrise).
- They share: complete frame 1 with both numbers, 2-4 word phase titles, zoom instead of cuts, silence before the hit, result held at the end. They differ: Cannae = pure crowd shape in 30 s; 300 = emotion, 65 s; Helm's Deep = place, weather and effects, 71 s.
- Fits: own project folder `Maratha Battles/` (Maratha battles and forts, Shorts). Weak fit for SRS Dwell, Asli Tasveer, @mr.sachinx191.
- Make: Flow still for the ground (0 credits) + WebGL instanced sprites + deterministic movement for `seek(t)` + HTML HUD. No Flow video credits.
- Caution: test crowd size on the GPU first; print "simulation"; starting numbers from facts.md; own music; brighter than the Rohan film. Nearest catalog styles: `battle-map-tactics` (tactics arrows), `siege-fortress-diagram` (forts); neither has a live crowd.

---

## Top picks for us

### SRS Dwell reels (10)
1. `spotlight-map-flyover` - tilted 3D terrain + spotlight on one plot: node/location reels without a flat map.
2. `receipt-expose-scroll` - printing receipt = stamp duty, GST, registration, hidden charges (swap dark bg to light).
3. `vox-halftone` - relief map + yellow highlight strips + photo magnifier: area / connectivity reels.
4. `structural-load-sketch` - drafting-board cutaway of a building: why redevelopment, cracks, FSI.
5. `wealth-compounding` - banknote + Sankey ribbons: EMI vs rent vs SIP, loan money flow.
6. `hoog-3d-monolith` - stylized 3D civil works: MTHL, coastal road, metro, tower (lift the dark bg).
7. `metro-line-growth` - line grows station by station: metro / road project reels (keep map tilted).
8. `realdata-3d-columns` - flag-topped height columns: tower heights, price per sq ft by area.
9. `quote-highlighter-reel` - open book + highlighted clause: RERA section / Act clause reels.
10. `quiz-countdown-hook` - 5-s guess-it hook in daylight 3D: price / area quiz openers.

### Marathi Documentary (8)
1. `vox-halftone` - satellite relief with elevation: Sahyadri, ghats, rivers.
2. `siege-fortress-diagram` - engraved map tilting into relief: forts and sieges.
3. `battle-map-tactics` - parchment 3D map with miniature ranks: Maratha battles.
4. `epichistory-3d-campaign` - painted storm + fleet: Maratha navy, Kanhoji Angre (re-grade purple).
5. `heritage-architecture-walk` - 3D reconstruction walk: Raigad, wadas, temples.
6. `geo-puzzle-diagram` - then vs now maps: seven islands of Mumbai, coastline change.
7. `stick-qa-history` - stick-figure Q&A: fast Shorts.
8. `macmave-3d-mystery` - night 3D terrain + searchlight: mood shots of ghats and forts.

### Asli Tasveer (6)
1. `receipt-expose-scroll` - itemized cost receipt: chai, auto fare, cane-juice breakdown.
2. `inflation-basket-shrink` - grocery basket + newsprint: price rise, shrinkflation.
3. `polymatter-vector-econ` - aerial map + product cut-out + price tags: where the money goes.
4. `wealth-scale-skyscraper` - stacked cubes: daily earnings scaled to yearly / crore.
5. `clean-vector-explainer` - light vector character + signal lines: daily-life systems.
6. `pareto-80-20-lever` - lever and weights: which cost decides the price.
