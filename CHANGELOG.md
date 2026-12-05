# Changelog

## 2026-12-05 (BJJ: The Stand-Up, five outcomes)
- New post `content/blog/bjj/stand-up-five-outcomes.md`, the first in the BJJ category. It covers Gabriel Rainho's (Head Coach, GFTeam Europe) Wandsworth BJJ workshop on 4 Dec 2026, with a summary and an outcome table. Published with his permission.
- `static/html/bjj-standup/`: six cards in the style of the earlier technique cards: a decision-tree overview plus one card per outcome (takedown successful or countered, guard pull passed or successful, double guard pull). Each card has a Start → Entry → Result pictogram strip, tips for both athletes, IBJJF scoring, the GFT logo and a credit line with a pen-sketch portrait of Gabriel (`gabriel-rainho-sketch.png`, made with `~/Documents/projects/bjj_technique_cards/make_sketch.py`).

## 2026-12-04 (Judo reader Part 2: the Kodokan's 100 techniques)
- `static/html/judo-story/`: 18 new chapters (14–31, "Part 2 · The Kodokan's 100 techniques"). Yamada-sensei teaches Ken all 100 Kodokan techniques in the official order: te-waza 1–16, koshi-waza 17–26, ashi-waza 27–47, ma-sutemi-waza 48–52, yoko-sutemi-waza 53–68, osaekomi-waza 69–78, shime-waza 79–90, kansetsu-waza 91–100. Each technique is a numbered card with its name, category, an English description and kuzushi/tsukuri/kake steps naming the body parts, plus Ken's questions and Sensei's answers. The four prohibited techniques are explained in outline only, with safety notes for strangles and locks.
- One new N4/N3 grammar point per chapter (〜たほうがいい through the volitional), with new verb forms, vocabulary and kanji cards. The chapter text lives in `data/waza_text.js`, built from the source project's `data/waza/*.js`.
- New chapter navigation (‹ / chapter drop-down grouped by part / ›). Technique cards show their number out of 100.
- Phone layout: dialogue lines and the word panel no longer run past the screen edge.
- `sw.js` VERSION bumped to `judo-v4`.
- Post `judo-story-n5-reader.md`: describes Part 2 and the chapter menu, and adds a note to practise only under a qualified instructor.

## 2026-11-29 (Judo reader: Pause, Continue, Return to beginning)
- `static/html/judo-story/`: new player buttons. **Pause** stops speech and remembers the sentence (Read story) or word (Word by word) being read; **Continue** (shown in Pause's place while paused) restarts from there; **Return to beginning** stops and selects the first word. Space toggles Pause/Continue while reading. Pause cancels and restarts rather than using `speechSynthesis.pause()`, which is unreliable on iPhone.
- `sw.js` VERSION bumped to `judo-v2`.

## 2026-11-29 (Judo reader as an installable offline web app)
- `static/html/judo-story/`: added `manifest.webmanifest` (standalone, theme #23408E), icons `icon-180/192/512.png` (柔 on indigo with a black belt, drawn from Yu Mincho), and `sw.js` (offline worker: network first with cached fallback for the page's own files, Google Fonts cached after first use; bump `VERSION` when the file list changes). `index.html` gains the manifest link, iPhone home-screen tags and the worker registration.
- Post `judo-story-n5-reader.md`: new "Put it on your phone as an app" section (Safari › Share › Add to Home Screen; Android Chrome › Install app).

## 2026-11-29 (Removed Other category)
- Removed the "Other" menu entry from `config.toml` and deleted `content/blog/other/` (it had no posts left after the Japan move). Old `/blog/other/<slug>/` post URLs still redirect through their aliases.

## 2026-11-29 (Tokugawa Ieyasu series moved to Japan)
- Moved `ieyasu-00-overview.md` … `ieyasu-21-death-deification.md` from `content/blog/other/` to `content/blog/japan/` (category "japan"). Each post has an alias so its old `/blog/other/<slug>/` URL redirects.
- `static/data/other/ieyasu/generate_posts.py` now writes to `content/blog/japan/` with the japan category, aliases and `/blog/japan/` series links; `build_ieyasu.py` map "post →" links point to `/blog/japan/`. Regenerated `static/html/ieyasu-map.html` and all 22 posts; apart from category, alias and link paths, the content is unchanged. The data stays in `/data/other/ieyasu/`.
- The Other category now has no posts.

## 2026-11-29 (New category: Japan)
- New category `content/blog/japan/` with a "Japan" menu entry (weight 55, after Other) in `config.toml`.
- Moved `judo-story-n5-reader.md` from `other/` to `japan/`; an alias redirects the old `/blog/other/judo-story-n5-reader/` URL.
- Added acknowledgement that the story, translations, explanations and reader page were generated with Claude: a "How this was made" section in the post and a footer on `static/html/judo-story/index.html`. The post also says the reader runs entirely in the browser, with no Claude or account needed.

## 2026-11-29 (Other: 柔道の物語 graded N5 reader)
- New: `static/html/judo-story/` (index.html, judo.js, judo.css, data/), copied from `~/Documents/projects/learn_short_stories/judo.html`. Added a note under the player that read-aloud uses the device's own speech voices, so it varies by device and browser.
- New post `content/blog/other/judo-story-n5-reader.md`: embeds the reader, with a section on read-aloud being device-dependent and how to add a Japanese voice on Mac, iOS, Windows and Android.

## 2026-11-28 (Luckfox build log #5: What a Filter Really Blocks)
- New post `content/blog/comp-science/what-a-filter-really-blocks.md`: the Luckfox Pico Ultra as a lens-filter light logger (AS7341 that arrived instead of an AS7343, sensor auto-detection, dashboard, snapshots, robustness, calibration with a halogen bulb and lux meter, error table). Links the now-public repo github.com/1697-20747/luckfox_tcs34725_histogram.
- New: `static/images/comp-science/luckfox-light-logger-dashboard.png` (cover; dashboard against the logger's simulator).

## 2026-11-28 (Other: Tokugawa Ieyasu series)
- New dataset `static/data/other/ieyasu/`: `events.csv` (37 events: Japanese + Western dates, calendar, precision, age, places, name at the time, certainty, debate note, source ids), `places.csv` (44 sites; 36 geocoded to OSM objects via Nominatim with name + 5 km checks, 8 flagged approximate), `movements.csv`, `names.csv` (11 name/title changes), `family.csv` (32 people), `sources.csv` (S01–S17); combined `ieyasu_dataset.json` and `ieyasu_events.geojson`.
- Scripts: `geocode_places.py` (Nominatim, 1 req/s), `build_ieyasu.py` (validates all cross-references; builds map + tree), `generate_posts.py` (writes posts from `post_bodies.md` + CSVs). Rebuild: `python3 build_ieyasu.py && python3 generate_posts.py`.
- New: `static/html/ieyasu-map.html` (Leaflet + OpenStreetMap/OpenTopoMap, timeline slider, `?event=<id>` focus), `static/html/ieyasu-family-tree.html`.
- New posts `content/blog/other/ieyasu-00-overview.md` … `ieyasu-21-death-deification.md` (overview + 21 event posts), each with fact box, focused map, disputed points, sources and series nav.
- `.claude/launch.json`: added `blog-hugo` dev server config.

## 2026-11-02 (Securitisation 101: update, Parts 5 and 6)
- Updated Parts 1-4, `content/docs/rmbs/*` to the current RMBS build (issue-date pricing, sourced market data, swap sized to the hedged exposure, amortising reserve, Class Z index flat, market-terms check, pool modes, currency integrity; sample deal Class A 9.7%).
- New: `securitisation-101-part-5.md` (credit enhancement mechanism and design), `securitisation-101-part-6.md` (BoE loan-level data tape and testing regime); diagrams `static/images/comp-science/ce_engine_process.svg`, `boe_tape_process.svg` (dark).
- Sample outputs in `static/html/` regenerated.

## 2026-10-03 (Economics: Twenty Letters)
- New (draft): `content/blog/economics/twenty-letters.md` — UK CPI Dec 2019→Aug 2026 vs 2% target (+32.4%, 4.29%/yr compound vs 2%; price level 16.0% above 2% path; 26/80 months inside 1–3%); reconciliation with BoE inflation calculator (£1,330.14 / 33.0% / 3.83% — 2019 annual-avg base, ~7.7yr annualisation); table + phase summary of all 20 Governor→Chancellor CPI open letters (Jun 2020–Sep 2026); critique (exogenous-cause framing, forecast-miss table, asymmetry, accountability, counter-arguments); M4 vs CPI 2000–2026 section; Sept 2026 MPC 6–3 split (hold 3.75%: Bailey, Breeden, Dhingra, Lombardelli, Ramsden, Taylor; hike to 4%: Greene, Mann, Pill) + unanimous QT-to-zero-by-2034 decision.
- New: `static/data/economics/uk_cpi_m4_monthly_1999-2026.csv` (ONS D7BT, D7G7; BoE IADB LPMAUYN, LPMVQJW; fetched 2026-10-03), `static/data/economics/inflation_since_2019_charts.py`.
- New: `static/images/economics/inflation-since-2019-cpi-vs-target.png`, `static/images/economics/inflation-m4-vs-cpi-2000-2026.png`.

## 2026-09-28 (LLM Credit series #11)
- New: `content/blog/comp-science/no-two-banks-say-it-the-same-way.md` — 11th post in the LLM Credit series. Agents vs pre-coded Python scraping; data-challenge examples from the audit logs of the last 10 banks (Webster, UniCredit, U.S. Bancorp, TD, Synchrony, State Street, SocGen, SMFG, Scotiabank, Santander); peer-comparison argument. Stats from `verified_metrics.sqlite` as at 2026-09-28.
- Series made sequential: `11.` entry added to the Full Series list in all 10 prior posts; `audit-the-neighbor-too.md` Next → new post.
- `expensive-on-purpose.md` (separate ops series): see-also line now links the new post; its own nav unchanged.
- `no-two-banks-say-it-the-same-way.md`: added sections "What It Costs to Get a Bank Through the Gate" (measured UBS/MUFG token anchors + indicative per-bank token table for last 10 banks, derived at 1.4–2.4K tokens/cell + ~84K bootstrap/session; active minutes from audit logs), "Three Options, One Viable Path" (coded vs manual ~2,750h/pass at assumed 5 min/cell over 33,102 cells vs agentic), "The Agent Gets Better Without Retraining" (checklist A1–C8, 2,015 location hints, 174 architecture_feedback, bootstrap skill + LESSONS.md). Description + Key Takeaways updated.
- `no-two-banks-say-it-the-same-way.md`: added "Ten more, from the rest of the corpus" (from `architecture_feedback`: #44/#18/#71 wrong company + resync re-ingest; #10/#136/#137 regulatory floor as actual; #59 Advanced vs Standardized; #106 APRA internationally-comparable row; #133/#117 parent vs group; #35/#115/#27 filename vs period; #116/#37/#55 units/scale; #90 SEC Item 301; #95/#93 IRRBB measurement; #94/#56 genuine outlier + self-contradicting source). Peer-comparison list +2 bullets (CBA, BNY).

## 2026-09-28
- `content/blog/economics/interest-rates-are-interesting.md`: added "Update — 28 Sep 2026" commentary (Mar→Aug 2026 curve moves); data as-at note updated.
- `static/data/economics/BoE_Spot_Curve_Master.csv`: appended BoE GLC nominal spot month ends Apr–Aug 2026; restored missing Jan 2025 row (original loader skipped first data row of 2025 file). 680 rows, 1970-01 → 2026-08, no gaps.
- `static/images/economics/10_spot_curve_animation.gif`: rebuilt, 227 quarterly frames to Aug 2026, maturity axis labelled, 1yr-earlier ghost curve, 10yr/steepness readout, 3s hold on last frame.
- `static/tools/yield_curve_player.html`: frames re-embedded (227); scrubber max / frame counter updated.
- New: `static/data/economics/boe_spot_curve_animation.py` (update + animation script), `BoE_spot_new_rows_2026-09.csv` (raw rows extracted from BoE 2025-to-present workbook, sheet "4. spot curve").
- Previous versions of the three data/image files in `_to_delete/boe_2026-04_backup/`.
