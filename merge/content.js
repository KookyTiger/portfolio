// ─────────────────────────────────────────────────────────────
// KookyTiger — MERGED LAYOUT (Léo × Laurens). Content & tuning.
// Paper blocks carry the words (Léo). Windows show the world: the tiger climbing DOWN a ladder on the right,
// its clips scrubbed by scroll (Laurens), project cards rising past it on the left (Laurens). Cards are paper in Léo's project format;
// the picture on each card is the object's silhouette, not a box.
// ─────────────────────────────────────────────────────────────

export const CATS = {
  product:     { name: 'Product design', tint: '#D6D9CF' },
  game:        { name: 'Games',          tint: '#D9D2DC' },
  film:        { name: 'Film',           tint: '#DDD3C8' },
  analytics:   { name: 'Analytics',      tint: '#CFD6DE' },
  app:         { name: 'App',            tint: '#D9D2DC' },
  interactive: { name: 'Motion',         tint: '#D9D2DC' },
  stage:       { name: 'Scenic design',  tint: '#DDD3C8' },
  mechanical:  { name: 'Mechanical design', tint: '#D6D9CF' },
  architecture: { name: 'Architecture',   tint: '#DDD3C8' },
};

// Placeholder silhouettes: flat ink cut-outs of the object each project is about (viewBox 0 0 200 140).
// `p` = paper colour cut-outs (holes) so the shape reads as an object, not a blob.
const PAPER_C = '#F1F1EE';
export const SIL = {
  level:   `<rect x="20" y="104" width="160" height="12" rx="6"/><rect x="66" y="56" width="68" height="46" rx="10"/><rect x="58" y="40" width="84" height="22" rx="11"/><rect x="66" y="45" width="68" height="12" rx="6" fill="${PAPER_C}"/><circle cx="104" cy="51" r="5"/><path d="M60 104 q0 -14 14 -14 h52 q14 0 14 14" fill="none" stroke="#111" stroke-width="8"/>`,
  map:     `<path d="M40 22 h44 v26 l30 -8 l40 14 l16 28 l-20 26 l-30 6 l-26 18 l-22 -14 l-24 -30 l-8 -34 z"/><circle cx="72" cy="52" r="7" fill="${PAPER_C}"/><circle cx="106" cy="70" r="7" fill="${PAPER_C}"/><circle cx="132" cy="90" r="7" fill="${PAPER_C}"/><circle cx="84" cy="98" r="7" fill="${PAPER_C}"/>`,
  caster:  `<rect x="94" y="14" width="30" height="26" rx="6"/><rect x="102" y="38" width="14" height="30"/><path d="M82 66 h54 v12 h-8 v34 h-10 v-34 h-18 v34 h-10 v-34 h-8 z"/><circle cx="109" cy="106" r="24"/><circle cx="109" cy="106" r="7" fill="${PAPER_C}"/><rect x="26" y="112" width="150" height="8" rx="4"/>`,
  ladder:  `<rect x="34" y="86" width="34" height="34" rx="6"/><rect x="82" y="60" width="34" height="60" rx="6"/><rect x="130" y="30" width="34" height="90" rx="6"/><circle cx="51" cy="72" r="8"/><circle cx="99" cy="46" r="8"/><circle cx="147" cy="16" r="8"/>`,
  headset: `<rect x="30" y="44" width="140" height="62" rx="24"/><circle cx="76" cy="75" r="16" fill="${PAPER_C}"/><circle cx="124" cy="75" r="16" fill="${PAPER_C}"/><path d="M40 60 q60 -46 120 0" fill="none" stroke="#111" stroke-width="10"/><rect x="86" y="96" width="28" height="10" rx="5" fill="${PAPER_C}"/>`,
  board:   `<path d="M14 66 l150 -18 q22 -2 22 18 v10 q0 16 -18 18 l-154 6 z"/><rect x="54" y="66" width="84" height="12" rx="6" fill="${PAPER_C}"/><rect x="24" y="96" width="140" height="6" rx="3"/>`,
  funnel:  `<path d="M30 24 h140 l-52 56 v34 l-36 10 v-44 z"/><circle cx="74" cy="12" r="5"/><circle cx="100" cy="8" r="4"/><circle cx="126" cy="14" r="5"/><rect x="82" y="118" width="36" height="6" rx="3"/>`,
  house:   `<path d="M100 18 l72 52 v56 h-144 v-56 z"/><rect x="118" y="86" width="26" height="40" fill="${PAPER_C}"/><rect x="60" y="82" width="26" height="22" fill="${PAPER_C}"/><path d="M64 96 q0 -14 12 -14 q12 0 12 14 v10 q-6 -4 -12 0 q-6 4 -12 0 z" fill="#111"/><circle cx="72" cy="94" r="2" fill="${PAPER_C}"/><circle cx="80" cy="94" r="2" fill="${PAPER_C}"/>`,
  reel:    `<circle cx="84" cy="70" r="50"/><circle cx="84" cy="70" r="9" fill="${PAPER_C}"/><circle cx="84" cy="38" r="9" fill="${PAPER_C}"/><circle cx="84" cy="102" r="9" fill="${PAPER_C}"/><circle cx="56" cy="54" r="9" fill="${PAPER_C}"/><circle cx="112" cy="54" r="9" fill="${PAPER_C}"/><circle cx="56" cy="86" r="9" fill="${PAPER_C}"/><circle cx="112" cy="86" r="9" fill="${PAPER_C}"/><path d="M128 96 q40 -30 60 6 v20 h-60 z"/>`,
  capsule: `<rect x="36" y="58" width="130" height="44" rx="22" transform="rotate(-24 100 80)"/><rect x="36" y="58" width="65" height="44" rx="22" transform="rotate(-24 100 80)" fill="${PAPER_C}" stroke="#111" stroke-width="8"/><rect x="146" y="20" width="18" height="52" rx="4"/><path d="M136 70 h38 l16 44 h-70 z"/>`,
  gift:    `<rect x="40" y="58" width="120" height="70" rx="6"/><rect x="32" y="40" width="136" height="22" rx="6"/><rect x="92" y="40" width="16" height="88" fill="${PAPER_C}"/><path d="M100 40 c-30 -30 -50 -6 -22 2 c-28 8 -8 30 22 -2 c30 30 50 6 22 -2 c28 -8 8 -30 -22 2 z"/>`,
  gears:   `<circle cx="72" cy="72" r="38"/><circle cx="72" cy="72" r="12" fill="${PAPER_C}"/><circle cx="132" cy="68" r="38"/><circle cx="132" cy="68" r="12" fill="${PAPER_C}"/><path d="M72 22 l8 14 h-16 z M72 122 l8 -14 h-16 z M22 72 l14 8 v-16 z M132 18 l8 14 h-16 z M132 118 l8 -14 h-16 z M182 68 l-14 8 v-16 z"/>`,
  wall:    `<path d="M20 30 h160 v90 h-160 z"/><path d="M60 40 l30 20 l-10 30 l30 10 l-20 20 h-40 z" fill="${PAPER_C}"/><rect x="30" y="120" width="12" height="14"/><rect x="158" y="120" width="12" height="14"/><circle cx="36" cy="136" r="4"/><circle cx="164" cy="136" r="4"/>`,
  table:   `<ellipse cx="100" cy="76" rx="58" ry="26"/><ellipse cx="100" cy="76" rx="42" ry="16" fill="${PAPER_C}"/><rect x="92" y="24" width="16" height="16" rx="4"/><rect x="92" y="112" width="16" height="16" rx="4"/><rect x="26" y="68" width="16" height="16" rx="4"/><rect x="158" y="68" width="16" height="16" rx="4"/><rect x="48" y="36" width="16" height="16" rx="4"/><rect x="136" y="36" width="16" height="16" rx="4"/>`,
};

export const PIECES = [
  { name: 'LevelUp',               slug: 'levelup',     cat: 'product',   year: '2025', sil: 'level',   img: 'assets/projects/levelup.webp', silImg: 'assets/projects/levelup-sil.webp', lineImg: 'assets/projects/levelup-line.webp', desc: 'A clip-on bubble level for barbells, narrowed from 70 written ideas and 21 sketches to one printed clip.', meta: ['DSGN 308', 'prototype'], take: 'My grocery-bag problem lost the vote to a crooked barbell, 63 to 82.5.',
    detail: { line: 'Built after watching gym-goers at SPAC misalign bars without ever noticing.', tools: 'AEIOU observational research at SPAC · user and lift-coach interviews · structured ideation (70 ideas → 21 sketches → 3 mockups) · three-setting mockup testing · 3D printing · Colab analysis of time-per-rep data', numbers: 'Against spec: 4.35/5 visibility (goal 4/5), 2.5 s setup (goal < 5 s), 100% of reps level with the vial in view (goal ≥ 90%). It missed two: it hit one of three testers’ chests, and it fits only 28.5 mm bars.', one: 'When the bar met the lift coach’s chest, the bubble split into several smaller ones — the device defeating its own readout.' } },
  { name: 'No-Tip-Clip',           slug: 'notipclip',   cat: 'product',   year: '2024', sil: 'caster',  img: 'assets/projects/notipclip.webp', lineImg: 'assets/projects/notipclip-line.webp', desc: 'An anti-tip caster for wheelchairs carrying halo-traction patients at Shriners Children’s.', meta: ['DTC', 'clinical'], take: 'The weight bag steadied the chair but was hard to place the same way twice. The wheel promised one size for all. $62.26 in parts.',
    detail: { line: 'A 3D-printed adjustable clamp and caster that works like a training wheel on a bicycle.', role: 'Wrote the interview guide, the mockup plans, the mockup test report and the instructions for use; drafted the safety evaluation.', tools: 'Client interviews and a site visit to Shriners Children’s Hospital · secondary research on halo traction · proxy-user testing with weighted loads and timed obstacle courses · 3D printing (Cura, 95% infill, ~50 h print) · McMaster-Carr hardware sourcing', numbers: 'Weight-bag tests against a 7 kg hanging load rated stability 2, 5, 8, 8 and flexibility 5, 7, 6, 4 (out of 10) at 1, 3, 5 and 10 kg: past 5 kg, more weight bought no stability. Parts came to $62.26; the clamp’s cutout is about 1.5× standard frame tubing.', one: 'Instead of adding weight, we added a point of contact with the floor.' } },
  { name: 'Slide Master',          slug: 'slidemaster', cat: 'product',   year: '2024', sil: 'board',   img: 'assets/projects/slidemaster.webp', lineImg: 'assets/projects/slidemaster-line.webp', desc: 'A wheelchair-to-shower transfer board where the seat slides, so the user’s skin doesn’t have to.', meta: ['DTC', 'wood'], take: 'The plywood started to crack before our tester put his full weight on it. We chose pine by sitting on it.',
    detail: { line: 'Redesigned around what goes wrong with existing boards: skin friction, slipping, getting on, and pinched fingers.', role: 'Led the mockup plan and the design-freeze documents; co-wrote the concept and rationale, the front matter and references; presented existing solutions and ran the demo at the poster session.', tools: 'Partner interviews and a site visit · iterative mockup testing · woodworking · drawer-slide mechanism · orthographic drafting · Tinkercad', numbers: 'Final board 29″ × 9″ × ¾″ with a 23″ × 3″ hollow cavity and a tapered onboarding end (offcuts tested at 10°, 20° and 30°); the seat rides on 12″ ball-bearing drawer slides.', one: 'The plywood started to crack before our tester put his full weight on it. We chose pine by sitting on the candidates, not by calculation.' } },
  { name: 'Northwestern Game Jam', slug: 'gamejam',     cat: 'game',      year: '2026', sil: 'house',   img: 'assets/projects/gamejam.webp', wide: true, desc: 'A Taoist exorcist hired to cleanse a haunted show-home, and the grandmother who refused to leave.', meta: ['game jam', 'Unity'], take: 'The concept pivoted three times. The question never changed: who has more claim to a home.',
    detail: { line: 'Northwestern Game Jam 2026, theme “Twist of Fate” — a four-person team, showcased May 9.', role: 'Wrote the game design document and the narrative bible.', tools: 'Game design documentation · narrative bible · Unity (first prototype in Godot) · AI-generated art and cutscenes · asset pipeline organization', one: 'The concept changed three times — a roommate living in the walls, an Airbnb, a realtor on a haunted block, a Daoist exorcist — but the question never did: who has more claim to a home, the person who owns it or the person who lived in it.' } },
  { name: 'GiftMe',                slug: 'giftme',      cat: 'app',       year: '2026', sil: 'gift',    img: 'assets/projects/giftme.webp', desc: 'An iOS app for saving what you want into wishlists friends and family can see — idea to App Store in two months.', meta: ['co-founder', 'iOS'], take: 'A beta of 13 friends and family shaped the UI before launch. The idea came from our own frustration with gift-giving.',
    detail: { line: 'Co-founded with three teammates; on the App Store since August 20, 2026.', role: 'Co-founder and front-end designer.', numbers: 'Idea to shipped app in two months; a pre-launch beta with 13 friends and family; on the App Store August 20, 2026.', one: 'The idea came from our own frustration with gift-giving.', todo: 'Kay: add what you built (design? iOS? growth?), a screenshot, and the App Store link.' } },
  { name: 'People Like Us',        slug: 'plu',         cat: 'interactive', year: '2026', sil: 'gears',   img: 'assets/projects/plu-dot.webp', desc: 'A logo animation rebuilt from a 900 × 900 GIF: two counter-rotating eight-lobed forms that morph into each other on contact.', meta: ['client', 'motion'], take: 'The original GIF was the only asset — no source file — so it was a rebuild, not an edit.',
    detail: { line: 'Two eight-lobed forms, counter-rotating, fusing where they touch.', tools: 'SDF / smin blending · 48 frames · linear colour diffusion in the fusion region · built in gated stages with Claude Code (extraction → parameter grid → full render → acceptance test)', one: 'Chose lobe-on-lobe collision (head-on squash) over tooth-in-gap meshing, and elastic recoil over a fixed centre distance — and accepted continuous off-axis contact as intrinsic to eight lobes.', todo: 'Kay: add the client context and the final GIF.' } },
  { name: 'Neighbors',             slug: 'neighbors',   cat: 'film',      year: '2026', sil: 'headset', img: 'assets/projects/neighbors.webp', desc: 'A VR film. You cannot cut. You can only wait.', meta: ['RTVF', 'VR'], take: 'In VR the edit is the viewer.',
    detail: { line: 'A VR film. You cannot cut. You can only wait.', one: 'In VR the edit is the viewer.', todo: 'Kay: add role, tools and a still — nothing verified beyond the card yet.' } },
  { name: 'Hidden Treasure',       slug: 'scenic',      cat: 'stage',     year: '2026', sil: 'wall',    img: 'assets/projects/scenic.webp', lineImg: 'assets/projects/scenic-line.webp', desc: 'A 3 m × 6 m mobile reveal wall for a student production: a cardboard exterior tears open to a fake-cash cavity backed by projection cloth.', meta: ['theatre', 'scenic design'], take: 'Plautus’s Aulularia nested inside a contemporary Shanghai developer story — two worlds, one wall.',
    detail: { line: 'A play within a play: a Shanghai old theatre wrapped around ancient Athens.', tools: 'Script analysis for the two scenic environments · hybrid 2×4 lumber + rebar frame · caster wagon base · projection cloth · fake-bill math · team delegation', numbers: '3 m × 6 m, on casters, about $400.', one: 'The cardboard tears. That is the reveal.', todo: 'Kay: add your role/title on the production and the production date.' } },
  { name: 'One Birth Too Many',    slug: 'onebirth',    cat: 'game',      year: '2026', sil: 'table',   desc: 'A Twine game set in a 1983 Chinese village under the One-Child Policy. One Friday morning, six perspectives, one dinner table.', meta: ['RTVF 360', 'Twine'], take: 'Choices in one character’s morning silently change another’s. You find out at dinner.',
    detail: { line: 'Replay one Friday morning from up to six perspectives before they all collide at a single dinner table.', role: 'Writer and designer (RTVF 360, Writing for Video Games).', tools: 'Twine / SugarCube 2.37.3 · branching narrative design · hub-and-spoke structure · multi-protagonist state tracking · HTML/JS', numbers: '24 endings across 2 playable protagonists and 6 explorable morning vignettes: 4 happen before dinner, the other 20 come out of a five-round dinner-table confrontation with a government inspector.', one: 'Choices made in one character’s morning silently change the conditions of another’s. You don’t find that out until dinner.' } },
  { name: 'Austin Vaccine Siting', slug: 'austin',      cat: 'analytics', year: '2025', sil: 'map',     img: 'assets/projects/austin.webp', desc: 'Clustered 44 Austin ZIP areas to site vaccine distribution: k-medoids first, then two Gurobi integer programs.', meta: ['IEMS 313', 'optimization'], take: 'We handed back two answers and said which one to pick depending on what you care about.',
    detail: { line: 'Balancing social vulnerability, population-weighted distance and human mobility — first as a custom k-medoids heuristic, then reformulated as two competing integer programs.', tools: 'Python · Gurobi (gurobipy) · pandas, numpy, scikit-learn · integer programming · k-medoids with a population-balance penalty · Haversine distance · SVI, census ZCTA and mobility-visit data · TIGER shapefiles', numbers: 'The all-pairs model at K = 2 splits Austin into clusters within 1% of each other by population, at 15% suboptimality on distance and vulnerability and 10% on connectivity. The medoids model reaches an objective value 15× better — but doesn’t balance population nearly as well. Weights came out of 132 generated cluster maps across 11 weight ratios.', one: 'We didn’t hand back one answer. We handed back two, and said which one to pick depending on whether you care more about serving equal populations or about the number in the objective function.' } },
  { name: 'CASE × Ama La Vida',    slug: 'alv',         cat: 'analytics', year: '2025', sil: 'ladder',  img: 'assets/projects/alv.webp', desc: 'Pricing and retention strategy for a virtual career-coaching company, from five years of churn data.', meta: ['consulting', 'pricing'], take: 'Members kept stepping down to cheaper plans. We raised the ceiling and rewarded staying up.',
    detail: { line: 'Built from competitor benchmarking and 2020–2024 membership churn data.', role: 'Pricing & Retention Strategies workstream (with two other analysts), on a six-analyst team under two project managers.', tools: 'Competitor pricing benchmarking · churn and retention cohort analysis · pricing-tier design · implementation planning · client presentation', numbers: 'Recommended raising the ceiling from $189.50 to $250 per session, restructuring the 12-session bundle from $1,933 to $2,550 and the 24-session from $3,638 to $4,800.', one: 'A cancellation says someone left, not how much they would pay. The plan changes said more.' } },
  { name: 'CASE × Yello',          slug: 'yello',       cat: 'analytics', year: '2024', sil: 'funnel',  img: 'assets/projects/yello.webp', desc: 'Mapped the HR-tech landscape for a campus-recruiting platform and picked partners it could grow with.', meta: ['consulting', 'partnerships'], take: '98.8% of the Fortune 500 already run an ATS. The opening isn’t displacement, it’s adjacency.',
    detail: { line: 'Competitive landscape and partnership targets for a campus-recruiting software company, including the federal channels the client asked about.', role: 'Partnership Identification & Expansion workstream (with two other analysts).', tools: 'Competitive and SWOT analysis of ATS vendors · secondary research synthesis (Gartner, Deloitte, McKinsey, J.P. Morgan) · partnership target identification', numbers: '98.8% of the Fortune 500 already run an ATS, and Workday holds 37.1% of that market to SuccessFactors’ 13.1%. 55% of recruiting executives expect to spend more on recruiting tech; 80% of vendors are expected to embed AI by 2027.', one: 'The opening isn’t displacement, it’s adjacency.' } },
  { name: 'AMG-786',               slug: 'amg',         cat: 'analytics', year: '2024', sil: 'capsule', img: 'assets/projects/amg.webp', desc: 'Financial analysis of a drug candidate: development costs, pricing, ten years of sales and NPV.', meta: ['CIV_ENV 205', 'Excel'], take: '“Proceed, but wary of Phase II.” I priced it against Wegovy, Mounjaro, Zepbound and Ozempic.',
    detail: { line: 'A go / no-go on a drug candidate, priced against Wegovy, Mounjaro and Ozempic.', role: 'The team’s “Calculator”; wrote the pricing analysis (Wegovy $1,349/mo, Mounjaro $1,100, Zepbound $1,060, Ozempic $959.60; inflation-adjusted 2033 average $1,470.41).', tools: 'Excel · revenue forecasting · NPV and IRR · decision tree · comparable pricing', numbers: '$3.37B in revenue in year ten; NPV positive in every sales-growth case we ran ($6.9B–$12.1B); recommendation: proceed, but wary of Phase II.', one: 'We budgeted for the tail, not the average: pessimistic on purpose, and we had to defend it.' } },
  // since 2026-10-01 (from the Studio, Kay approved): the card copy is the write-up's own — name, one-liner, when, course, software; the take is one of its sentences
  { name: 'Nylon Bike Caliper',    slug: 'bike-caliper', cat: 'mechanical', year: '2026', sil: 'caster', img: 'assets/projects/bike-caliper.webp', lineImg: 'assets/projects/bike-caliper-line.webp', desc: 'Nylon rear brake caliper arms, 47.7% lighter on the second print, and a lesson in leverage.', meta: ['MECH_ENG 240', 'NX'], take: 'Lighter arms flexed more, but the hand force barely moved: only the lever ratio could fix that.' },
  { name: 'Peek-a-Boo House',      slug: 'peek-a-boo-house', cat: 'architecture', year: '2025', sil: 'house', img: 'assets/projects/peek-a-boo-house.webp', lineImg: 'assets/projects/peek-a-boo-house-line.webp', desc: 'A family house on a busy street that decides what passers-by get to see.', meta: ['CIV_ENV 385-1', 'Revit'], take: 'The house peeks where the family gathers.' },
];

// Page rhythm: paper / window / paper / window / paper / window (Léo), three windows share one shaft (Laurens).
// Ledges with torches on the left wall of the shaft (decor behind the cards).
export const LEDGE_X = [-6.0, -2.2];
// Sections = floors of the building. Each: a title paper (140vh) → the world re-skinned → the projects → the value statement,
// revealed char by char OVER the room (Léo's library statement) so two papers never touch. `deck: true` = the projects live on
// the screen of one big computer that fills the floor; the camera holds in front of it while the previews slide left.
// `id` = the floor's id in the Studio (merge/writeups/_studio.json): which projects stand on it, and in what order, comes from the
// Studio (app.js → applyLineup); `pieces` here is only the fallback when no write-up is approved yet.
export const SECTIONS = [
  // five floors since 2026-11-10 (Kay: "Yes, build it"): what she builds by directing agents comes first, what she draws comes last
  { id: 'ai',          num: '01', title: 'BUILT WITH AI',        sub: 'agents · apps · films · this site',          theme: 'page',     pieces: [],              value: [''] },
  { id: 'engineering', num: '02', title: 'ENGINEERING',          sub: 'product · mechanical · clinical',            theme: 'workshop', pieces: [0, 1, 2, 13],   value: ['T-SHAPED.', 'WIDE ACROSS,', 'DEEP IN', 'ONE STEM.'] },
  { id: 'design',      num: '03', title: 'DESIGN & INTERACTION', sub: 'games · apps · motion · vr',                 theme: 'bar',      pieces: [3, 4, 5, 6, 8], value: ['{N_UP} MONSTERS.', 'EVERY ONE', 'HAD A', 'DEADLINE.'] },
  { id: 'analytics',   num: '04', title: 'ANALYTICS & STRATEGY', sub: 'optimization · pricing · market sizing · finance', theme: 'computer', deck: true, pieces: [9, 10, 11, 12], value: ['HALF OF PRICING', 'IS DECIDING', 'WHAT NOT', 'TO COUNT.'] },
  { id: 'art',         num: '05', title: 'VISUAL ART',           sub: 'architecture · stage · drawing',             theme: 'atelier',  pieces: [14, 7],         value: [''] },
];
export const TITLE_SCREENS = 1;                                    // each floor's title: a full-screen paper block (Kay, 2026-10-01: the transition between floors is the paper itself, Léo's way; the elevator doors were dropped)
export const INTRO_SCREENS = 2.4;                                  // the intro window after the hero: the tiger leans off the ladder and talks (a game dialogue bubble)
export const MEADOW_SCREENS = 3.4;                                 // the meadow window after the archives: landing, turn, sit, the talent show
export const LAND_AT = 0.45;                                       // the landing, in screens after the meadow window's top reaches the top of the screen
export const VALUE_SCREENS = 1;                                    // the value statement takes one screen at the end of its window, over the room

// ── The motion pass (Kay, 2026-10-01): the opening, the floors' elevator doors and lights, each floor's own way of showing its work
// OPENING (seconds): the title card holds at least `card` once the tiger is in, folds away (`cardOut`), the tiger drops onto the paper
// (`drop`), waves when clicked (`wave`); then a line is drawn through it (`line`), the paper splits along it and slides off both ways
// (`split` [start, end]) while the camera backs out to the rail (`dolly` [start, end]); the nav and the statement arrive at `chrome`.
// The opening in beats (Kay, 2026-10-06, replacing the paper split): the title card holds while the tiger loads → it folds away → the tiger drops
// onto the bright paper and bounces twice (drop) → waves hello (wave) → suddenly black (black) → a line in the dark, COPY.entry.dark (line) → cut to
// the alley: its lamp blinks twice and holds (beam) → the alley comes up around it (rise; the nav rises at chrome) → scroll. seconds per beat.
export const OPENING = { card: 1.5, cardOut: 0.7, drop: 1.35, wave: 1.5, black: 0.6, line: 1.8, beam: 1.4, rise: 2.2, chrome: 1.0, nod: 2.2, zoom: 3.2 };   // zoom: world units the camera starts farther back, dollying in over beam + rise
// LIGHTS: the new floor arrives dark (`dark` × its ambient light) under the title paper, and its lamps click on one by one between `on`
// [from, to] screens after the slab (the paper has left the screen at +1); a lamp below the frame stays off until it rises into view
// (motion-sensor lights), so the whole descent keeps lighting up
export const LIGHTS = { dark: 0.2, on: [0.55, 1.15], click: 0.07 };
// how each floor shows its work and says its statement (by room skin): print = the drawing prints into the part, spot = a spotlight
// finds each object in the dark, deck = the computer; stamp / neon / type = the value statement's letters
export const FLOOR_STYLE = { page: { show: 'prompt', value: 'type' }, workshop: { show: 'print', value: 'stamp' }, bar: { show: 'spot', value: 'neon' }, computer: { show: 'deck', value: 'type' }, atelier: { show: 'tape', value: 'stamp' } };
// prompt (the blank page, floor 01): a line Kay gave the agent types itself over the object (`type` [from, to] = the object's distance below the
// middle of the screen, in screens), then the object comes back like a tool result, row by row (`ret`, in `rows` steps).
// tape (the atelier, floor 05): the piece is taped to the wall as it reaches the middle (`stick`); on hover a corner peels and its underdrawing shows.
export const SHOW = { prompt: { type: [0.5, 0.16], ret: [0.2, 0.0], rows: 12 }, tape: { stick: [0.34, 0.06] } };
// the tools that are AI: a project that names one in its write-up's software (any floor but the first) wears a small mark beside its name
export const AI_TOOLS = ['claude', 'cursor', 'chatgpt', 'midjourney', 'runway', 'tripo'];

// World skins. `ink: 'light'` = pale words and nav over a dark room (Léo flips his nav white over the library).
export const THEMES = {
  // the top: a back alley after school (Kay, 2026-10-06) — dusk, a warm lamp over the platform, the tag on the wall; the nav stays ink (ALLEY below)
  stone:    { bg: '#7C7772', fog: [10, 32], ink: 'light', wall: [122, 12, 18], side: [108, 12, 18], key: 0.74, keyColor: 0xE2D2BA, hemi: 1.0, hemiSky: 0x97A0AE, hemiGround: 0x3F3A36, torch: 0xFFD9A0, torchI: 6, camLight: 0, camColor: 0xFFFFFF },
  // floor 01, the blank page: a paper-white room with nothing in it but a cursor per project. It arrives black (the opening's "who turned
  // the light off?" once more) and the white floods in over `arrive` screens after the slab, instead of lamps clicking on one by one
  page:     { bg: '#F1F1EE', fog: [14, 60], ink: 'dark',  wall: [241, 1, 0], side: [233, 1, 0], plain: true, wallGlow: 1.0, slab: 0xD9D7D0, ledge: 'none', arrive: [0.58, 0.74], arriveDark: 0.015, arriveBg: 0,
              key: 0.9, keyColor: 0xFFFFFF, hemi: 1.25, hemiSky: 0xFFFFFF, hemiGround: 0xDEDCD6, torch: 0xF2A93B, torchI: 1.2, camLight: 0, camColor: 0xFFFFFF },
  workshop: { bg: '#CFC9BD', fog: [12, 40], ink: 'dark',  wall: [176, 16, 14], side: [160, 16, 14], key: 0.95, keyColor: 0xFFF1D6, hemi: 1.0, hemiSky: 0xE6E9EC, hemiGround: 0xB8B0A2, torch: 0xFFD9A0, torchI: 5, camLight: 0, camColor: 0xFFFFFF },
  bar:      { bg: '#15121D', fog: [8, 30],  ink: 'light', wall: [58, 16, 10],  side: [48, 16, 10],  key: 0.18, keyColor: 0xC9B8FF, hemi: 0.34, hemiSky: 0x5C4F8A, hemiGround: 0x1A1420, torch: 0xFF8AC4, torchI: 5, camLight: 6.5, camColor: 0xF3E4EC },
  library:  { bg: '#1E1710', fog: [9, 32],  ink: 'light', wall: [70, 14, 12],  side: [60, 14, 12],  key: 0.22, keyColor: 0xFFE0B0, hemi: 0.36, hemiSky: 0x6B5A44, hemiGround: 0x1C1510, torch: 0xFFC978, torchI: 7, camLight: 6.0, camColor: 0xFFE2B8 },
  // floor 05, the atelier: daylight from a skylight on plaster walls, a drafting table, a roll of trace; the pieces are taped to the wall
  atelier:  { bg: '#DDD8CC', fog: [13, 46], ink: 'dark',  wall: [226, 1, 5], side: [214, 1, 5], plain: true, wallGlow: 0.5, slab: 0xC9C2B4, ledge: 'none',
              key: 1.05, keyColor: 0xFFF6E4, hemi: 1.1, hemiSky: 0xF3F5F7, hemiGround: 0xCFC6B4, torch: 0xFFE9C0, torchI: 3, camLight: 0, camColor: 0xFFFFFF },
  computer: { bg: '#12151C', fog: [9, 34],  ink: 'light', wall: [52, 14, 10],  side: [44, 14, 10],  key: 0.2,  keyColor: 0xDCE6F5, hemi: 0.34, hemiSky: 0x4E5A72, hemiGround: 0x14161C, torch: 0xBFD4F5, torchI: 5, camLight: 4.0, camColor: 0xE2EAF6 },
};
// The computer (floor 03): the screen is a plane facing the camera; its DOM strip is laid over the projected rectangle every frame.
// `box` = the screen in NDC [x0, x1, y0, y1] per layout tier; `entry` = screens into the window before the camera holds;
// the hold lasts (projects − 1) screens: one screen of scroll slides the strip one preview to the left; `exit` = screens of descent
// past the desk before the value statement. z = 0.7 keeps the body in front of the pier (its face is at z −0.1).
export const DECK = { z: 0.7, entry: 0.5, exit: 1.5, box: { desktop: [-0.9, 0.28, -0.6, 0.6], mobile: [-0.9, 0.9, -0.05, 0.8] }, bezel: 0.22, depth: 0.55, beige: 0xD8CDB4, dark: 0x2A2A2E };
// The desktop under the previews (Kay, 2026-11-04: "像一个彩蛋一样"): the screen's red ✕ closes the analytics, a classic desktop is
// behind them, and the folder is the door to her apply agent. The password goes to the app itself, never checked here (nothing
// of it in this repo): `link` is the file kookytiger.github.io/apply forwards with, the app's address on her own network; from
// anywhere else the app answers nothing within `wait` ms and the door says `denied` to whoever is typing.
export const DOOR = { title: 'Analytics & Strategy', folder: 'the three letter j word', app: 'Apply Agent', line: ['RESTRICTED AREA.', 'Authorized personnel only.'], denied: 'Access denied.',
  icons: { pc: 'My Computer', bin: 'Recycle Bin', an: 'Analytics' }, link: 'https://kookytiger.github.io/apply/link.json', wait: 2500 };
export const CARD_ART = 'photo';                                     // 'sil' = ink silhouette cut from the photo · 'photo' = the colour cut-out itself
export const SCREEN_PER_CARD = 1.0;                                // vh per card inside a window
export const SHORE_TEXT_AT = LAND_AT;                               // shore statement centre, in screens into the meadow window: = the landing, so the words arrive with the tiger

// The rail (Léo): camera position is a LINEAR function of page scroll, everywhere, paper included. Lenis is the only smoothing.
// Léo's header cameraParams are rangePos (0, 2.4, 4) over the 200vh header: down 2.4, forward 4. We keep those numbers.
export const RATE = 1.0;                                           // world units the camera descends per 100vh (2.0 per 200vh header ≈ ⅓ of the frame)
export const CAMERA = { x: 0, z: 5.2, pitch: -0.12, fov: 34, header: { rangeZ: 4, screens: 2 } };

// The climber (Laurens): the character stays in frame on the right; its CLIPS are scrubbed by scroll (action.time = f(scroll)).
export const TIGER = {
  x: 1.6,                 // world x of the ladder / the tiger (ndc ≈ +0.63)
  pier: 0.75,             // the pier's left edge, this far left of the ladder (Kay, 2026-10-01: was 1.5 — the rooms only had half the screen; now they reach past the middle)
  glue: 1.08,             // hips sit this far below the camera while climbing (fixed screen position, ndc y ≈ −0.33)
  ledgeY: -2.25,          // top platform (world y); camera starts at y = 0 (hips at the start of the climb sit 0.13 below it)
  ladderZ: 0,             // the ladder plane; hips hang at z = +0.33 (belly to the wall, back to you)
  rung: 0.3,              // rung spacing; each limb steps every other rung
  step: 0.6,              // world units per climb cycle (= 2 rungs) → 2 cycles per 100vh at RATE 1.2
  hipH: 0.72,             // standing hip height
  // scroll phases in screens (s = scroll / 100vh): idle → turnToWall → overEdge → climb → (landing) land → turnAround → sit
  idleEnd: 0.3, turnEnd: 0.7, edgeEnd: 1.3, landLen: 0.35, turnBackLen: 0.4,   // the edge is done before the hero paper covers the tiger
  glance: { yaw: 1.19, pitch: -0.32, turn: 0.15, hold: 0.4, back: 0.35 },   // Laurens headGlance: 68°, 28°, .15 s / .4 / .35
  // Kay's tiger (Tripo model, rigged in Mixamo), built by merge/tools/tiger_anim.py: one clip per state (idle, turn, mount, climb, sit, wave).
  // height = standing height in world units; lift = how much lower than the procedural rig its hips hang, so the chibi (big head, low hips)
  // keeps the same place in the frame; z* = where it stands on the platform, at the edge, on the grass; xGround = the step left it takes
  // off the ladder onto the grass (the stage for the talent show, clear of the pier and the rails); settle = how much further the camera
  // sinks after the landing so the grass and the whole sitting tiger are in frame (phones need more). fallback = fractions of its height
  // measured in Blender on the clips (ladder climb rise per cycle, rail half-width, hips in front of the ladder, left toe below the hips at the
  // start phase, hips height at rest and at the start and top of the mount clip); the GLB's own samples replace them once it has loaded.
  glb: { url: 'assets/tiger/tiger.glb', height: 1.9, lift: 0.55, liftMobile: 0.95, zStand: -1.0, zEdge: -0.3, zGround: 0.7, xGround: -0.45, settle: 0.45, settleMobile: 1.1,
         fallback: { rise: 0.1359, rail: 0.149, depth: 0.107, relToe: -0.137, hipsRest: 0.207, mountStart: 0.172, mountEnd: 0.44 } },
};

export const COPY = {
  nav:    { name: 'KookyTiger', sub: 'Zishu Kay Tu', links: ['Work', 'About', 'Archives'] },
  card:   { ai: 'with' },                                             // the AI mark beside a project's name: "with Claude Code · Midjourney"
  // the Work index (Kay, 2026-11-23): the building's directory, opened by Work in the nav. {n} projects, {f} floors; `ai` marks a row made with an AI tool
  index:  { title: 'Work', count: '{n} projects · {f} floors', ladder: 'or take the ladder, floor by floor', close: 'Esc to close', ai: 'AI' },
  entry:  { hint: 'Click the tiger', hintTouch: 'Tap the tiger', sub: 'or scroll', dark: '- who turned the light off? -' },   // the opening: the line that shows in the dark after the tiger's hello
  header: { statement: ['{N_CAP} floors down.', 'A monster on each.'], scroll: 'Scroll to descend' },
  hero:   { words: ['KOOKY', 'T-SHAPED', 'TIGER'], reveal: ['MADE + RTVF', 'NORTHWESTERN ’27', 'WUHAN → EVANSTON'], indication: '(Click the tiger)' },
  // the intro is the tiger talking from the ladder, page by page (Kay's own words, unchanged); photo = a picture of Kay shown on hover (none yet)
  intro:  { who: 'KOOKYTIGER', you: 'YOU', name: 'Kay Tu', sub: 'Wuhan → Chicago · Northwestern ’27 · MaDE + RTVF', photo: 'assets/about/kay.webp', locked: 'Locked — open {n} projects first', unlocked: 'Unlocked',
            // the dialogue box's script (the real one is writeups/_site.json → copy.intro.script; the grammar is in app.js above parseScript)
            script: '# start\nHi! I\'m Kay Tu. Born and raised in Wuhan, China; now a senior at Northwestern, in Chicago, on a dual degree: Manufacturing & Design Engineering, and Radio/Television/Film.\n\n> Nice to meet you, Kay. -> bye\n\n# bye\nTalk to me — I bet we\'ll find something in common.\n@ Say hi ↗\n\n> Start over -> start' },
  talents: { hint: 'psst — click me', trigger: 'Ask for a trick', title: 'Talent show', close: 'Close', locked: 'see {n} projects',
             acts: [['dance', 'Dance', 'watch this.', 0], ['zombie', 'Zombie', 'braaains.', 4], ['catwalk', 'Catwalk', 'serving.', 8], ['thumbs', 'Thumbs up', 'all {N}. respect.', 13]] },   // [id, label, quip, projects seen to unlock — never more than are on the site]
  // the visitor's progress (Kay, 2026-10-01): projects seen unlock acts and the wardrobe; a few achievements, each said once; a return visit is noticed
  progress: { seen: '{n} / {t} seen', time: '{m} min', wardrobe: 'Wardrobe', wardrobeTitle: 'Wardrobe', nothing: 'nothing yet — see a project', lockedItem: 'see {n}', soon: 'soon',
              ach: { first: 'first monster down', floor: 'floor {f} cleared', half: 'halfway. the zombie is yours', all: '{N} down. the trick is yours', landed: 'the other shore', back: 'welcome back · last time: floor {f}' },
              quips: { back: 'oh. you again.', nod: ['mm-hm.', 'that one was fun.', 'yeah. that one.', 'good eye.'], rush: ['...', 'too fast.', 'you missed one.'], stay: ['still here?', 'take your time.', 'i can wait.'] } },
  shore:  { words: ['THE OTHER', 'SHORE'], sub: '{N} floors down · grass, finally', sayhi: 'Say hi ↗', tiger: 'peace. for now.' },
  archives: { title: 'Archives', note: 'monsters too small to mention' },
  section:  { projects: 'projects' },
  footer: { words: ['{N_UP} DOWN.', 'BRING', 'YOUR BOSS'], sayhi: 'Say hi ↗', email: 'kaytu2027@u.northwestern.edu', bottom: ['Zishu Kay Tu', 'Northwestern MaDE + RTVF', '© 2026'] },
  cursor: { tiger: 'click the tiger', card: 'open' },
  panel:  { role: 'What I did', tools: 'Tools', numbers: 'Numbers', one: 'The one thing', ask: 'Ask me for the full report ↗', close: 'Close',
            // a write-up opens on its short version (problem / solution / impact / tools, ~30 s); a tab switches to the whole process (Kay, 2026-10-05)
            brief: 'In short', full: 'The whole process', problem: 'Problem', solution: 'Solution', impact: 'Impact', more: 'Read the whole process', resize: 'drag' },
};

// The wardrobe (G2, Kay makes the pieces): modelled on assets/src/wear/tiger-ref.glb, exported alone with transforms applied, so each sits
// on the tiger in the reference's coordinates; `bone` is the Mixamo bone it rides (Head for hats and glasses, Neck for ties and scarves,
// Spine1 for a backpack); `need` = projects seen to unlock. src null = not delivered yet: shown in the wardrobe as "soon", never requested.
export const WEAR = [
  { id: 'hardhat',    name: 'Hard hat',   bone: 'Head',  need: 1,  src: null },
  { id: 'goggles',    name: 'Goggles',    bone: 'Head',  need: 3,  src: null },
  { id: 'sunglasses', name: 'Sunglasses', bone: 'Head',  need: 5,  src: null },
  { id: 'bowtie',     name: 'Bow tie',    bone: 'Neck',  need: 7,  src: null },
  { id: 'headphones', name: 'Headphones', bone: 'Head',  need: 10, src: null },
  { id: 'crown',      name: 'Crown',      bone: 'Head',  need: 13, src: null },
];
// the visitor's reward (G3): a nod when you stay on a project this long (seconds) with the page still; a look-away when a project passes the
// middle in less than `rush` seconds; `cursor` = how the tiger's head follows the pointer while it climbs (C-b); `light` = the cursor's lamp (C-a)
export const REWARD = { stay: 2.6, rush: 0.5, rushEvery: 12, cursor: { yaw: 1.1, pitch: 0.45, maxYaw: 1.5 }, light: { ahead: 1.5, ease: 7 } };

export const ARCHIVE = [
  ['Running', 'AI-assisted short — the storyboard survived, the model didn’t', 'RTVF 376', '2026'],
  ['WIND × DFA', 'Tech-literacy curriculum for justice-impacted women', 'Design for America', '2024'],
  ['Bike caliper', 'Rear brake caliper, 115 g → 60 g, road-tested', 'ME 240', '2026'],
  ['Prosthetic foot', '3D-printed PLA foot, loaded to failure', 'MaDE', '2025'],
  ['Reverie', 'Dream journaling app', 'Personal', '2026'],
  ['MiraclePlus', 'Investment analyst intern', 'Beijing', '2025'],
];

// Léo's camera has no mouse orbit (rotation ranges are 0); Laurens's headline tilt stays on the DOM statements.
export const MOUSE = { headline: { x: 4, y: 5, rotY: 0.28, rotX: 0.35, damping: 0.1 } };
export const MOTION = {
  reveal: { ease: '0.4, 0, 0, 1', duration: 1.125, stagger: 0.1, heroStagger: 0.25 },
  hide:   { ease: '0.86, 0, 0.07, 1', duration: 0.75 },
  cursor: { inDuration: 0.65, inEase: 'elastic.out(0.75)', outDuration: 0.3, outEase: 'expo.out' },
  header: { parallax: 800, fadeStart: 0.2, fadeEnd: 0.45 },
  drift:  { from: 4, to: -8 },     // Laurens: a card slides up a little (vh) while it is the active one
};

// Light world (Léo: the world is as light as the paper). Sky top → bottom, and the three stage tints (Laurens's thresholds).
export const SKY = { top: '#C9D3DC', bottom: '#77726D', windowMix: 0.25, shore: '#E6EEEA', flipMs: 800 };
// the alley at the top: its lamp (a spot over the platform, warm, with a visible cone), and the tag sprayed on the wall (the header statement,
// COPY.header.statement, in a graffiti face: app.js → graffitiTexture). The lamp is what clicks on in the opening's beam.
export const ALLEY = { lamp: { color: 0xFFD2A0, intensity: 38, angle: 0.52, penumbra: 0.55, distance: 16, cone: 0.09 }, tag: { x: -2.6, dy: 1.3, w: 6.0, phone: { x: 0, dy: 3.75, w: 3.0 }, color: '#F2A93B', outline: '#2A2016', font: 'Sedgwick Ave Display', tilt: -0.045 } };
export const LIGHT = {
  exposure: 1.0,
  key:  { color: 0xFFF3E0, intensity: 0.85, intensityShore: 1.6 },
  hemi: { sky: 0xE8EEF4, ground: 0xC9C2B4, intensity: 1.2, skyShore: 0xDFF0FF, groundShore: 0x8FB36F, intensityShore: 1.25 },
  torch: { color: 0xFFE2B8, intensity: 6, distance: 8 },
  lamp:  { color: 0xFFD9A0, intensity: 8, distance: 10 },
};
