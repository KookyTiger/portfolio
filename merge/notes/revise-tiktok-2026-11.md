# Portfolio revision — TikTok AI Product Designer Graduate (2027 start)

Written 2026-11-11, with Kay. Target: TikTok Design, "AI Product Designer Graduate (TikTok-Design) – 2027 Start", San Jose, job code A223257A. The role: design TikTok's AI products and tools concept to launch, with Product and Engineering; C-side, mobile (iOS/Android guidelines), Figma, component systems; "frequent user of AI products with a clear understanding of AI capabilities and interaction paradigms"; preferred: an AI product design case study, motion/visual/research skills.

HR's rubric (Kay's notes from the recruiter, 2026-11-11):

1. Visual craft
2. Creativity and originality (独特的设计)
3. Design details
4. Portfolio typography
5. Information architecture
6. Motion smoothness
7. Mobile UI realism (界面细节是否真实)
8. Product thinking and problem solving: how the problem was found and defined, how it was solved, how the research was done
9. Real-world impact
10. AI ability and AI experience

## Where the site stands (live build e65932e, 2026-11-11)

Twelve projects on five floors: 01 Built with AI 1 (Apply Agent) · 02 Engineering 4 · 03 Design 2 (Game Jam, People Like Us) · 04 Analytics 4 · 05 Visual Art 1. In the Studio, not live: reverie and This Portfolio (floor 01), GiftMe (design), Neighbors / Hidden Treasure / One Birth (empty drafts).

| Rubric | Now | Evidence | Gap |
|---|---|---|---|
| 1 Visual craft | Strong on the site, weak on the work shown | The alley, the tiger, the rooms, the opening. The objects are cut-outs of physical parts, a dot, a board window. | Almost no product screens anywhere. A design reviewer judges craft on screens. |
| 2 Originality | Strong | A scroll-scrubbed tiger, a dialogue-box about, a talent show, a desktop easter egg. Nobody else has this. | None. Keep. |
| 3 Design details | Strong on the site, thin in the write-ups | Lamps click on, the print head, tape strips, the CRT. | Write-ups are walls of text; few figures, no annotated screens, no before/after except PLU's hair fix. |
| 4 Typography | Good | Léo's grid, the Type table, mono labels, the number rows on the Apply Agent page. | The panel's long blocks need rhythm: figures, captions, pull-quotes, number rows in every write-up, not only one. |
| 5 Information architecture | Right order, wrong weight | AI first, floors by discipline, the lift display. | Floor 01 has one project in a two-screen room. The work this role wants (AI products, the one mobile app) is one live, two drafts, one not written. No deep link to a write-up (only `/apply-agent/`). First work appears ~6.5 screens down. |
| 6 Motion | Good | Linear camera, Lenis, every state scrubbed; reduced-motion honoured. | Not checked on a mid-range laptop or iPhone Safari lately; the performance pass (DPR cap, 1024 shadow map) is still open. |
| 7 Mobile UI realism | Missing | No iOS or Android screen is on the site. GiftMe (an App Store app, designed in Figma) has only icon explorations as pictures. reverie's mockups are Chinese on an English-only site. | The biggest gap for this role. |
| 8 Product thinking, research | Strong on engineering, uneven elsewhere | LevelUp: 20-person survey, 10 interviews, 8 competitors, AEIOU at SPAC; No-Tip-Clip and Slide Master: clinical observation. | Design and AI write-ups open on a "premise" or a self-observed pain; research is one line ("13 testers reshaped the interface") with no what-changed; no benchmark of existing tools; no root cause. |
| 9 Impact | Present, buried | Apply Agent: an hour to fifteen minutes, 82 submitted; GiftMe is on the App Store; PLU presented to the client; Game Jam judged; CASE for real clients. | Impact sits inside the brief; nothing at card level says it. GiftMe's App Store launch is not on the site at all. |
| 10 AI ability | Unusual and real, framed as building, not designing | 247 commits directing Claude Code; 350+ prompts for the dot maker; Unity MCP; GPT Image → Tripo; Claude API in reverie behind rule tables. | The role is designing AI experiences. The AI interaction decisions she already made (never press Submit, approval cards, show the model's thinking instead of a spinner, sources on every outline card, the model may only interpret computed rules) are scattered inside build stories instead of standing as design. |

## The goal

In thirty seconds on a phone, the site reads as an AI product designer's: floor 01 holds four AI product case studies with real screens, each told as found → researched → defined → designed (the AI interaction decisions) → built → impact, and the site's own craft holds up under a designer's eye on a phone.

Done when:

- Floor 01 has at least four projects (Apply Agent, reverie, This Portfolio, the AI film), each with at least four figures of real UI and captions.
- Every design and AI write-up answers HR's four questions in its own blocks: how the problem was found, how it was researched, how it was solved, what changed (with a number).
- One mobile product (GiftMe) is live with real iOS screens, states included.
- Every write-up has a direct link and opens in under three seconds on a phone.
- The five value statements are written, or that screen is dropped.
- Checked on an iPhone in Safari and a mid-range laptop in Chrome: no jank, nothing hidden, the OG image fresh.

## Track A — content for floor 01 (the "a lot more content" ask)

A1. **Apply Agent, retold as AI interaction design.** Same facts, new shape: the research block (what she tried before, what existing tools do, the belief-change sentence), a "Designed" block with the screens and the decisions — human in the loop (never Submit, one key approves exactly what is on screen), trust (every outline card cites a source, a made-up number blocks approval, a job page is data), feedback (the running summary from six seconds instead of a spinner at 88 s), control (Undo on every inbox change, lanes she sets that the agent cannot move). Screens from her own running app: the board, an outline card, a fact-check block, the review page, the inbox card with Undo.

A2. **reverie, approved.** Pictures exist (four mockups, phone day/night). The Chinese UI on an English-only site is Kay's decision (annotate in English beside each screen; or an English build; or keep Chinese and say the product is Chinese-language). The AI-design story is already there: the chart is computed, the model only reads it; the almanac voice; capture in ten seconds; home is a look-back, not an input.

A3. **This Portfolio, approved.** The 100-site study, the two references, nine rules the agent reads every session, frames as the test. Pictures exist (contact sheets, the tiger). Add the Studio as a screen: the tool she designed for herself.

A4. **The AI film.** The Neighbors candidates folder holds Midjourney, Kling and Runway frames. A write-up on the `product` template's film variant: the brief, what the tools could and could not do, the shots, the edit. Needs Kay's facts (which film, which tools did what, when).

A5. **GiftMe, published on the design floor with the AI mark.** The one Figma-designed, App Store-shipped mobile product. Needs: Figma frames or App Store screenshots (onboarding, save a wish, a wishlist, a friend's list, reactions, empty state), the 1.0 → 1.1 before/after, what the 13 testers changed (specifics), the brand sheet. Stays on Design (a floor is what the work is; AI is how), wears "with Cursor · GPT Image".

A6. **Optional, only if Kay wants it:** one concept piece designed in Figma for mobile (an AI feature end to end: entry, prompt, streaming state, result, correction, failure), to show iOS detail at TikTok's standard. Honest label: concept, not shipped.

## Track B — the case-study structure (from the Design Research Resources sheet)

The sheet is the DTC research kit, in stages: needs finding → opportunity screening → benchmarking → any stage. Its methods become the questions each block has to answer:

- **Secondary first**: review articles, mining papers / web and reviews / patents — what the landscape already knows.
- **Primary**: interviews with a discussion guide (Talking to Humans, IDEO's guide), observation written up as AEIOU (activities, environments, interactions, objects, users).
- **Screening**: a screening matrix (criteria × options); the consumption-chain map (HBR, "Discovering New Points of Differentiation"); AI opportunity discovery.
- **Benchmarking** existing solutions against Norman's seven: discoverability, affordances, signifiers, mapping, feedback, constraints, conceptual model.
- **Root cause** before solutions.
- **"We entered the week believing X; the evidence showed Y; so we now Z"** — the sentence that proves research changed the design.
- **Biases** named when they bit.

Proposed template `product` for floor 01, offered to the design floor too (replaces `build`'s problem · spec · rules · build · use · measure · next):

1. **Found** — the problem, how I noticed it, for whom; one scene.
2. **Believed → learned** — secondary (what is known), primary (n interviews, what was observed, AEIOU), benchmark (existing tools vs Norman's seven), the belief-change sentence.
3. **Defined** — root cause; the rules (what it must never do); done-when; non-goals. (Today's `spec` + `rules`.)
4. **Designed** — flows and screens; the AI interaction decisions: what the model does vs what code does, trust, control, feedback and latency, failure states; the screening matrix if options were weighed. New.
5. **Built** — directing the agent: spec versions, prompts, what broke. (Today's `build`.)
6. **Impact** — numbers in use, before → after, what people did. (Today's `use` + `measure`.)
7. **Next** — what is not there yet, what I would measure.

Every block carries at least one figure with a caption. The short version (`brief`) keeps problem / solution / impact and gains one line: the AI interaction decision.

## Track C — craft on the site

C1. **Thirty seconds on a phone.** A deep link per write-up (`#slug` opens the panel at the project; the standalone page the app builds for Apply Agent, for every write-up), so a case can be linked from the resume. A project index (name, floor, one line) reachable from the nav for a reviewer who wants the list.
C2. **Mobile pass on a real iPhone**: the opening, the dialogue box, each floor's show, the panel with its tabs and figures, the deck, the meadow. Fix what hides or jumps.
C3. **The panel's typography**: figures with captions, number rows and pull-quotes in every write-up (the Apply Agent page already has the number row); a figure style in `writeup-view.css`; the brief as the first screen.
C4. **Floor 01's room with four projects**: check the prompt-typed reveal and the tool-result rows with four objects; the blank slab at the end of a short window.
C5. **Value statements**: one line per floor, or drop the screen (open since 2026-09-29).
C6. **Performance pass** (DPR cap, 1024 shadow map), a check on a mid-range laptop; the **OG image** refreshed (the link preview the recruiter sees in Lark or email).
C7. **Positioning words** (Kay's call): the header's "A whole brain engineer." and the nav tagline "Product, film, games, analytics" say nothing about designing; the about box's "work" answer could name AI product design.

## Track D — the Studio

D1. Template `product` in `_studio.json`; floor 01's toolkit (claude, cursor, chatgpt, figma, midjourney, runway, kling).
D2. Card editor fields for `prompt`, `ai` and a new `impact` line (shown with the name on the floor).
D3. Figures with captions inside blocks, if the block format does not carry them yet.

## Sequence

Round 1 (content first): A2, A3 (approve, with the reverie decision) → floor 01 goes 1 → 3 at once. A1 (Apply Agent retold, screens). B (the template) so A1 lands in the new shape. A5 (GiftMe pictures from Kay).
Round 2 (craft): C1, C3, C2, C4, C5. D1–D3 as the content needs them.
Round 3 (finish): A4 (the AI film), C6, C7, a last pass with HR's ten lines on a phone.

## Round 1 — status 2026-11-11

Done (Claude):
- Template `product` in the Studio's library (`~/apply-agent/profile/portfolio/public/_studio.json`): found → believed/learned → defined → designed → built → impact → next, hints from the research sheet. Floor 01's suggested tools gain Figma. The library reaches the site with her next Publish (`portfolioPublish.ts` carries `_studio.json`).
- Apply Agent retold on it (`public/apply-agent.json`, private half logged): two new blocks, `learned` (before the agent: the hour by the hour, the 120 rows, alert emails, Simplify's autofill, the non-goals; every fact from BUILD_SPEC.md) and `designed` (the AI interaction decisions: approval is the unit, trust shown not asked, progress not a spinner, Undo everywhere, the agent stops where she starts, the page is data). `rules`, `truth`, `use`, `lines`, `broke`, `measure` stay as free blocks under their stage; the fifteen-minute line moved to Impact; skills gain Competitive analysis and Interface design.
- A fourth line in the short version, "The AI decision" (`brief.ai`): rendered by `merge/writeup-view.js`, edited in the Studio (`studio/ui/studio.js`). Site rebuilt (`index.html`).
- Checked in the Studio at :8010: template, blocks, brief render; no console errors.

Waiting on Kay for round 1:
- Read the retold Apply Agent in the Studio and press Publish (her click only).
- Screens for the `designed` block, on demo data (the list is in the block's note): a job card with its progress bar, an outline card with its sources, a fact-check block, the express card, the inbox digest with Undo, the fill parked at a review page, the running summary.
- Approve reverie and This Portfolio (the reverie Chinese-screens decision first).
- Commit and push `merge/writeup-view.js`, `index.html`, `merge/dist/index.html`, this note.

## Waiting on Kay

1. reverie's Chinese screens: annotate in English, an English build, or keep Chinese with a label.
2. GiftMe stays on Design with the AI mark (recommended), or moves to 01.
3. The AI film: which film, which tools did what, when.
4. A concept piece in Figma (A6): yes or no.
5. Screens to supply: Apply Agent (from her running app), GiftMe (Figma or App Store), the 1.0 → 1.1 pair, the 13 testers' specifics.
6. The positioning words (C7) and the five value lines (C5).
