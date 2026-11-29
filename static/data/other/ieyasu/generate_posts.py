#!/usr/bin/env python3
"""Generate the Tokugawa Ieyasu blog series from the curated dataset.

Reads post_bodies.md (hand-written prose) and the CSVs, and writes
content/blog/japan/ieyasu-*.md. Each post gets: a fact box built from
events.csv, a map iframe focused on its main event, debate notes,
full source citations and series navigation. Re-run after any data edit:

    python3 build_ieyasu.py && python3 generate_posts.py
"""
import csv, re
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE.parents[3]
OUT = ROOT / "content" / "blog" / "japan"
DATE = "2026-11-28"
TAGS = '["history", "japan", "tokugawa-ieyasu", "sengoku", "maps"]'
DATA_URL = "/data/other/ieyasu"

# main event for each post's map focus
FOCUS = {
    "ieyasu-01-hostage-years": "imagawa_hostage", "ieyasu-02-okehazama": "okehazama",
    "ieyasu-03-kiyosu-alliance": "kiyosu_alliance", "ieyasu-04-mikawa-ikko-ikki": "ikko_ikki",
    "ieyasu-05-becoming-tokugawa": "tokugawa_name", "ieyasu-06-totomi-hamamatsu": "totomi",
    "ieyasu-07-anegawa": "anegawa", "ieyasu-08-mikatagahara": "mikatagahara",
    "ieyasu-09-nagashino": "nagashino", "ieyasu-10-nobuyasu": "nobuyasu_death",
    "ieyasu-11-honnoji-iga": "honnoji_iga", "ieyasu-12-tensho-jingo": "tensho_jingo",
    "ieyasu-13-komaki-nagakute": "komaki_nagakute", "ieyasu-14-submission": "submission",
    "ieyasu-15-odawara-edo": "odawara_edo", "ieyasu-16-road-to-sekigahara": "aizu_oyama",
    "ieyasu-17-sekigahara": "sekigahara", "ieyasu-18-shogun": "shogun",
    "ieyasu-19-osaka-winter": "osaka_winter", "ieyasu-20-osaka-summer": "osaka_summer",
    "ieyasu-21-death-deification": "death",
}
OVERVIEW = "ieyasu-00-overview"
OVERVIEW_TITLE = "Tokugawa Ieyasu 0: Timeline, Maps, Names and Family (Series Overview)"


def load(n):
    return list(csv.DictReader(open(HERE / n, encoding="utf-8")))


def split(v):
    return [x for x in (v or "").split(";") if x]


def parse_bodies():
    text = (HERE / "post_bodies.md").read_text(encoding="utf-8")
    posts = []
    for block in re.split(r"^=== ", text, flags=re.M)[1:]:
        head, body = block.split("\n", 1)
        slug, title, desc = [x.strip() for x in head.split("|", 2)]
        posts.append({"slug": slug, "title": title, "description": desc, "body": body.strip()})
    return posts


def fm(title, desc, minute, slug):
    t = title.replace('"', '\\"'); d = desc.replace('"', '\\"')
    return (f'---\ntitle: "{t}"\ndate: {DATE}T12:{minute:02d}:00Z\ndraft: false\n'
            f'aliases: ["/blog/other/{slug}/"]\n'
            f'categories: ["japan"]\ntags: {TAGS}\ndescription: "{d}"\nshowToc: true\ntocopen: false\n'
            f'cover:\n  image: ""\n  alt: ""\n  caption: ""\n---\n\n')


def iframe(event_id, h=560):
    q = f"?event={event_id}" if event_id else ""
    return (f'<iframe src="/html/ieyasu-map.html{q}" loading="lazy" width="100%" height="{h}" '
            f'style="border:1px solid #333;border-radius:8px" title="Map of Tokugawa Ieyasu\'s movements"></iframe>\n'
            f'<small>Interactive map: drag the timeline or press Play. Basemap &copy; OpenStreetMap contributors. '
            f'<a href="/html/ieyasu-map.html{q}" target="_blank">Open full screen</a>.</small>\n')


def series_nav(posts, i):
    lines = ["\n---\n", "## The series\n"]
    prev_ = posts[i - 1] if i > 0 else None
    next_ = posts[i + 1] if i + 1 < len(posts) else None
    nav = []
    if prev_: nav.append(f"← Previous: [{prev_['title']}](/blog/japan/{prev_['slug']}/)")
    if next_: nav.append(f"Next: [{next_['title']}](/blog/japan/{next_['slug']}/) →")
    lines.append("  \n".join(nav) + "\n")
    lines.append("<details><summary>Full series</summary>\n")
    for j, p in enumerate(posts):
        t = p["title"]
        lines.append(f"{j}. **{t}** (this post)" if j == i else f"{j}. [{t}](/blog/japan/{p['slug']}/)")
    lines.append("\n</details>\n")
    return "\n".join(lines)


def fact_box(evs, P):
    rows = ["| | |", "|---|---|"]
    for e in evs:
        places = ", ".join(f"{P[p]['name_en']} ({P[p]['name_ja']})" for p in split(e["place_ids"]))
        wd = f"{e['date_western']} ({e['western_calendar']})" if e["date_western"] else "—"
        rows.append(f"| **{e['title']}** | {e['date_japanese']}<br>Western: {wd}<br>"
                    f"Name at the time: *{e['ieyasu_name_at_time']}*" + (f" · age {e['age']}" if e['age'] else "")
                    + f"<br>Places: {places}<br>Certainty: {e['certainty']} |")
    return "\n".join(rows) + "\n"


def sources_block(ids, S):
    out = ["## Sources\n"]
    for s in sorted(ids):
        out.append(f"- **{s}** {S[s]['citation']} — *{S[s]['used_for']}*")
    out.append(f"\nFull dataset: [events.csv]({DATA_URL}/events.csv) · [places.csv]({DATA_URL}/places.csv) · "
               f"[sources.csv]({DATA_URL}/sources.csv). Western dates are Julian before October 1582 and Gregorian after; "
               "Japanese lunisolar dates are given as recorded.\n")
    return "\n".join(out)


def overview(posts, events, places, names, family, sources):
    P = {p["place_id"]: p for p in places}
    approx = [p for p in places if p["coord_source"].startswith("approx")]
    tl = ["| # | Year | Event | Name at the time | Main place | Post |", "|---|---|---|---|---|---|"]
    for e in events:
        main = P[split(e["place_ids"])[-1]]["name_en"]
        num = e["post_slug"].split("-")[1]
        tl.append(f"| {e['seq']} | {e['year']} | {e['title']} | {e['ieyasu_name_at_time']} | {main} | [{num}](/blog/japan/{e['post_slug']}/) |")
    nm = ["| From | Name / title | Japanese | Kind | Occasion |", "|---|---|---|---|---|"]
    for n in names:
        nm.append(f"| {n['from_year']} ({n['from_date_japanese']}) | **{n['name_romaji']}** | {n['name_japanese']} | {n['kind']} | {n['occasion']} |")
    src = "\n".join(f"- **{s['source_id']}** ({s['type']}) {s['citation']} — *{s['used_for']}*" for s in sources)
    body = f"""This series follows Tokugawa Ieyasu (1543–1616) from hostage child to founder of the shogunate that ruled Japan until 1868. It sets out where he was, when and under what name. I built the dataset first and wrote the posts from it, so every date, place and name in the series is in a CSV you can check.

Each later post covers one key event or a tight cluster of events, with its own focused map, a fact box taken from the dataset, the scholarly disputes where there are any, and full sources.

## The map

{iframe(None, 640)}
Colours mark the type of event; green lines are movements. Dashed lines are low-certainty reconstructions (the 1582 Iga crossing). Click any point to see the place, its Japanese name and where its coordinates come from.

## Timeline

{chr(10).join(tl)}

## His names

Ieyasu changed his name four times before he was twenty-four, and was then known by a series of court titles. The table also gives the name used in each post's fact box.

{chr(10).join(nm)}

Two things are easy to get wrong. First, the change to **Tokugawa** falls on the 29th day of the 12th month of Eiroku 9, which is **early 1567** in the Western calendar, so both 1566 and 1567 appear in the literature. Second, the date he became **Motoyasu** is not recorded; c.1558 is an estimate.

## Family tree

<iframe src="/html/ieyasu-family-tree.html" loading="lazy" width="100%" height="760" style="border:1px solid #333;border-radius:8px" title="Tokugawa Ieyasu family tree"></iframe>
<small>[Open full screen](/html/ieyasu-family-tree.html). Data: [family.csv]({DATA_URL}/family.csv) ({len(family)} people).</small>

## The dataset

All files are in [`/data/other/ieyasu/`]({DATA_URL}/):

| File | Contents |
|---|---|
| [events.csv]({DATA_URL}/events.csv) | {len(events)} events: Japanese and Western dates, calendar, precision, age, place ids, name at the time, summary, outcome, **certainty**, **debate note**, source ids |
| [places.csv]({DATA_URL}/places.csv) | {len(places)} places with English/Japanese names, province, coordinates and **coordinate provenance** (OSM object id, or "approximate") |
| [movements.csv]({DATA_URL}/movements.csv) | Routes between places, with certainty |
| [names.csv]({DATA_URL}/names.csv) | Name and title changes |
| [family.csv]({DATA_URL}/family.csv) | Relatives, with parent/spouse links |
| [sources.csv]({DATA_URL}/sources.csv) | Bibliography keyed S01–S17 |
| [ieyasu_dataset.json]({DATA_URL}/ieyasu_dataset.json) / [ieyasu_events.geojson]({DATA_URL}/ieyasu_events.geojson) | Combined JSON, and GeoJSON for any GIS tool |

### How it was built

1. **Events** were compiled from the modern biographies (Totman for English, Honda and Shiba for Japanese), checked against the near-contemporary *Shinchō kōki* for the Nobunaga years, with Turnbull and Kasaya for the campaign detail. Where the Tokugawa-era tradition (*Mikawa monogatari*, *Tokugawa jikki*) is the only source for a story, the event is marked *medium* certainty and the debate is spelled out.
2. **Dates** keep the Japanese lunisolar date as primary. Western equivalents follow the standard literature: Julian before 15 October 1582 and Gregorian after, which is the convention in English-language scholarship. I did not recompute them independently; use the National Diet Library's calendar tables (S15) to check. Where only the month or season is known, the `date_precision` column says so.
3. **Places** were geocoded against OpenStreetMap with the Nominatim API ([geocode_places.py]({DATA_URL}/geocode_places.py)). A match was accepted only if it was within 5 km of a hand-placed point **and** the OSM feature's name matched the site name. {len(places) - len(approx)} of {len(places)} places have an OSM object id; the remaining {len(approx)} ({", ".join(p["name_en"] for p in approx)}) are flagged approximate. Battlefields are inherently imprecise: Okehazama and Mikatagahara in particular have disputed locations.
4. **Movements** are straight lines between known points. They show sequence, not roads.
5. **Validation**: [build_ieyasu.py]({DATA_URL}/build_ieyasu.py) checks that every place, source, family link and event reference resolves before it builds the map and tree. [generate_posts.py]({DATA_URL}/generate_posts.py) writes the fact boxes in each post from the same CSVs.

### Open-source mapping

The map uses [Leaflet](https://leafletjs.com) (BSD-2) with [OpenStreetMap](https://www.openstreetmap.org/copyright) tiles (data ODbL) and an optional [OpenTopoMap](https://opentopomap.org) relief layer (CC-BY-SA). Modern basemaps show modern coastlines and land use. Edo Bay and the Osaka shoreline in particular have moved substantially since the sixteenth century through land reclamation.

## Sources

{src}

Primary sources are cited for what they say, not as neutral records. *Mikawa monogatari* and *Tokugawa jikki* were written by and for the Tokugawa, and much of the familiar Ieyasu story comes from them.
"""
    return body


def main():
    events, places, sources = load("events.csv"), load("places.csv"), load("sources.csv")
    names, family = load("names.csv"), load("family.csv")
    P = {p["place_id"]: p for p in places}
    S = {s["source_id"]: s for s in sources}
    bodies = parse_bodies()
    assert [b["slug"] for b in bodies] == list(FOCUS), "post_bodies.md order/slugs must match FOCUS"
    known = set(FOCUS)
    for e in events:
        assert e["post_slug"] in known, f"{e['event_id']} -> unknown post {e['post_slug']}"

    series = [{"slug": OVERVIEW, "title": OVERVIEW_TITLE}] + bodies
    OUT.mkdir(parents=True, exist_ok=True)

    ov = fm(OVERVIEW_TITLE, "A curated, sourced dataset of Tokugawa Ieyasu's life: timeline, interactive OpenStreetMap map of his campaigns and movements, name changes and family tree.", 0, OVERVIEW)
    ov += overview(series, events, places, names, family, sources) + series_nav(series, 0)
    (OUT / f"{OVERVIEW}.md").write_text(ov, encoding="utf-8")

    for i, b in enumerate(bodies, start=1):
        evs = [e for e in events if e["post_slug"] == b["slug"]]
        debates = [e for e in evs if e["debate_note"]]
        src_ids = {s for e in evs for s in split(e["source_ids"])}
        md = fm(b["title"], b["description"], i, b["slug"])
        md += "## At a glance\n\n" + fact_box(evs, P) + "\n"
        md += iframe(FOCUS[b["slug"]]) + "\n"
        md += b["body"] + "\n\n"
        if debates:
            md += "## What is disputed\n\n" + "\n".join(f"- **{e['title']}**: {e['debate_note']}" for e in debates) + "\n\n"
        md += sources_block(src_ids, S)
        md += series_nav(series, i)
        (OUT / f"{b['slug']}.md").write_text(md, encoding="utf-8")
    print(f"wrote {len(series)} posts to {OUT}")


if __name__ == "__main__":
    main()
