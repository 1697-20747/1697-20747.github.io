#!/usr/bin/env python3
"""Validate the Tokugawa Ieyasu dataset and build its outputs.

Inputs (this folder): events.csv, places.csv (from geocode_places.py),
movements.csv, names.csv, family.csv, sources.csv
Outputs:
  ieyasu_dataset.json         - everything, joined, for reuse
  ieyasu_events.geojson       - one point per event x place, plus route lines
  ../../../html/ieyasu-map.html          - Leaflet + OpenStreetMap map
  ../../../html/ieyasu-family-tree.html  - family tree
Run:  python3 build_ieyasu.py
"""
import csv, json, sys, html
from pathlib import Path

HERE = Path(__file__).parent
HTML_DIR = HERE.parents[2] / "html"


def load(name):
    with open(HERE / name, encoding="utf-8") as f:
        return list(csv.DictReader(f))


def split(v):
    return [x for x in (v or "").split(";") if x]


def validate(events, places, moves, names, family, sources):
    errs = []
    pid = {p["place_id"] for p in places}
    sid = {s["source_id"] for s in sources}
    eid = {e["event_id"] for e in events}
    fid = {p["person_id"] for p in family}
    for e in events:
        errs += [f"event {e['event_id']}: unknown place {p}" for p in split(e["place_ids"]) if p not in pid]
        errs += [f"event {e['event_id']}: unknown source {s}" for s in split(e["source_ids"]) if s not in sid]
    for m in moves:
        errs += [f"movement {m['movement_id']}: unknown place {p}" for p in split(m["route_place_ids"]) if p not in pid]
        if m["event_id"] not in eid:
            errs.append(f"movement {m['movement_id']}: unknown event {m['event_id']}")
    for n in names:
        errs += [f"name {n['seq']}: unknown source {s}" for s in split(n["source_ids"]) if s not in sid]
    for p in family:
        for k in ("father_id", "mother_id", "spouse_of"):
            if p[k] and p[k] not in fid:
                errs.append(f"family {p['person_id']}: unknown {k} {p[k]}")
        errs += [f"family {p['person_id']}: unknown source {s}" for s in split(p["source_ids"]) if s not in sid]
    seqs = [int(e["seq"]) for e in events]
    if seqs != sorted(seqs):
        errs.append("events not in seq order")
    return errs


def build_geojson(events, places, moves):
    P = {p["place_id"]: p for p in places}
    feats = []
    for e in events:
        for i, pid in enumerate(split(e["place_ids"])):
            p = P[pid]
            feats.append({"type": "Feature",
                          "geometry": {"type": "Point", "coordinates": [float(p["lon"]), float(p["lat"])]},
                          "properties": {"kind": "event", "event_id": e["event_id"], "year": int(e["year"]),
                                         "seq": int(e["seq"]), "type": e["type"], "title": e["title"],
                                         "place_id": pid, "place": p["name_en"], "place_ja": p["name_ja"],
                                         "primary": i == len(split(e["place_ids"])) - 1 or e["type"] == "battle"}})
    for m in moves:
        coords = [[float(P[x]["lon"]), float(P[x]["lat"])] for x in split(m["route_place_ids"])]
        feats.append({"type": "Feature", "geometry": {"type": "LineString", "coordinates": coords},
                      "properties": {"kind": "movement", "movement_id": m["movement_id"], "event_id": m["event_id"],
                                     "year": int(m["year"]), "label": m["label"], "certainty": m["certainty"],
                                     "note": m["note"]}})
    return {"type": "FeatureCollection", "features": feats}


MAP_TEMPLATE = r"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tokugawa Ieyasu - campaigns and movements, 1543-1617</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<style>
 :root{--bg:#1d1e20;--panel:#2e2e33;--ink:#dadadb;--muted:#9b9c9d;--accent:#c9a227;--line:#3a3a40}
 *{box-sizing:border-box}html,body{margin:0;height:100%;background:var(--bg);color:var(--ink);
 font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
 #wrap{display:grid;grid-template-rows:auto 1fr auto;height:100%}
 header{padding:10px 14px;border-bottom:1px solid var(--line);display:flex;gap:12px;align-items:center;flex-wrap:wrap}
 header h1{font-size:15px;margin:0;font-weight:600}
 header .yr{font-variant-numeric:tabular-nums;color:var(--accent);font-weight:700;font-size:18px;min-width:3.5em}
 input[type=range]{flex:1;min-width:180px;accent-color:var(--accent)}
 button,select{background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:6px;padding:4px 10px;font:inherit;cursor:pointer}
 #main{display:grid;grid-template-columns:1fr 320px;min-height:0}
 #map{min-height:300px}
 #side{border-left:1px solid var(--line);overflow:auto;padding:10px 12px}
 #side h2{font-size:15px;margin:2px 0 4px}#side .meta{color:var(--muted);font-size:12px;margin-bottom:6px}
 #side .debate{border-left:3px solid var(--accent);padding:4px 8px;margin:8px 0;font-size:13px;color:#cfcfcf}
 .ev{padding:6px 4px;border-bottom:1px solid var(--line);cursor:pointer}.ev:hover,.ev.on{background:var(--panel)}
 .ev b{color:var(--accent);font-variant-numeric:tabular-nums;margin-right:6px}
 footer{padding:6px 14px;border-top:1px solid var(--line);color:var(--muted);font-size:11.5px;display:flex;gap:14px;flex-wrap:wrap}
 .lg span{display:inline-flex;align-items:center;gap:4px;margin-right:10px}.dot{width:10px;height:10px;border-radius:50%;display:inline-block}
 @media(max-width:900px){#main{grid-template-columns:1fr 250px}#side{font-size:13px}}
 @media(max-width:600px){#main{grid-template-columns:1fr;grid-template-rows:55% 45%}#side{border-left:0;border-top:1px solid var(--line)}}
 .leaflet-popup-content{font-size:13px}
</style></head><body><div id="wrap">
<header><h1>Tokugawa Ieyasu, 1543&ndash;1617</h1><span class="yr" id="yr"></span>
<input type="range" id="slider"><button id="play">&#9654; Play</button>
<label><input type="checkbox" id="cum" checked> show earlier events</label></header>
<div id="main"><div id="map"></div><div id="side"><div id="detail"></div><div id="list"></div></div></div>
<footer><span class="lg" id="legend"></span>
<span>Map data &copy; OpenStreetMap contributors (ODbL). Points from Nominatim where an OSM feature exists, else approximate (flagged). Routes are straight lines between known points, not roads.</span></footer>
</div>
<script>
const DATA = __DATA__;
const COLORS = {battle:"#e0524d",campaign:"#e89a3c",political:"#5b9bd5",personal:"#9b7fd1",name_change:"#c9a227",movement:"#6cbf84"};
const P = Object.fromEntries(DATA.places.map(p=>[p.place_id,p]));
const E = DATA.events;
const params = new URLSearchParams(location.search);
const focus = params.get("event");

const map = L.map("map",{zoomSnap:0.25});
const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
const topo = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",{maxZoom:17,attribution:'&copy; OpenStreetMap contributors, SRTM | style &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)'});
L.control.layers({"OpenStreetMap":osm,"OpenTopoMap (relief)":topo}).addTo(map);
const layer = L.layerGroup().addTo(map);

document.getElementById("legend").innerHTML = Object.entries(COLORS).map(([k,c])=>`<span><i class="dot" style="background:${c}"></i>${k.replace("_"," ")}</span>`).join("");

const years = E.map(e=>+e.year);
const slider = document.getElementById("slider");
slider.min = 0; slider.max = E.length-1; slider.step = 1;
const esc = s => String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function placeTag(p){
  const src = p.coord_source.startsWith("OpenStreetMap") ? `OSM ${esc(p.osm_ref)}` : "approximate";
  return `<b>${esc(p.name_en)}</b> ${esc(p.name_ja)}<br><span style="color:#888">${esc(p.province)} &middot; ${src}</span><br>${esc(p.note)}`;
}

function draw(idx, fit){
  layer.clearLayers();
  const cum = document.getElementById("cum").checked;
  const cur = E[idx];
  document.getElementById("yr").textContent = cur.year;
  const shown = E.filter((e,i)=> i===idx || (cum && i<idx));
  const bounds = [];
  shown.forEach(e=>{
    const on = e===cur;
    DATA.movements.filter(m=>m.event_id===e.event_id).forEach(m=>{
      const ll = m.route_place_ids.split(";").map(x=>[+P[x].lat,+P[x].lon]);
      L.polyline(ll,{color:COLORS.movement,weight:on?3.5:1.5,opacity:on?.95:.35,dashArray:m.certainty==="low"?"6 6":null})
        .bindTooltip(`${m.year}: ${esc(m.label)}${m.note?"<br><i>"+esc(m.note)+"</i>":""}`).addTo(layer);
      if(on) ll.forEach(x=>bounds.push(x));
    });
    e.place_ids.split(";").forEach(pid=>{
      const p=P[pid];
      L.circleMarker([+p.lat,+p.lon],{radius:on?8:4,color:on?"#fff":COLORS[e.type],weight:on?2:1,fillColor:COLORS[e.type],fillOpacity:on?.95:.5})
        .bindPopup(`<div style="color:#222"><b>${e.year} &middot; ${esc(e.title)}</b><hr style="margin:4px 0">${placeTag(p)}</div>`).addTo(layer);
      if(on) bounds.push([+p.lat,+p.lon]);
    });
  });
  if(fit && bounds.length) map.fitBounds(bounds,{padding:[40,40],maxZoom:11});
  const ds = cur.date_western ? `${esc(cur.date_western)} (${esc(cur.western_calendar)})` : "";
  document.getElementById("detail").innerHTML = `<h2>${esc(cur.title)}</h2>
   <div class="meta">${esc(cur.date_japanese)}<br>${ds} &middot; age ${esc(cur.age)} &middot; certainty: ${esc(cur.certainty)}<br>Name at the time: <b>${esc(cur.ieyasu_name_at_time)}</b></div>
   <p>${esc(cur.summary)}</p><p><i>${esc(cur.outcome)}</i></p>
   ${cur.debate_note?`<div class="debate">${esc(cur.debate_note)}</div>`:""}
   <div class="meta">Sources: ${cur.source_ids.split(";").join(", ")} &middot; <a style="color:#c9a227" href="/blog/other/${cur.post_slug}/" target="_top">post &rarr;</a></div>`;
  document.querySelectorAll(".ev").forEach((el,i)=>el.classList.toggle("on",i===idx));
}

document.getElementById("list").innerHTML = E.map((e,i)=>`<div class="ev" data-i="${i}"><b>${e.year}</b>${esc(e.title)}</div>`).join("");
document.querySelectorAll(".ev").forEach(el=>el.onclick=()=>{slider.value=el.dataset.i;draw(+el.dataset.i,true)});
slider.oninput = ()=>draw(+slider.value,true);
document.getElementById("cum").onchange = ()=>draw(+slider.value,false);
let timer=null;
document.getElementById("play").onclick = function(){
  if(timer){clearInterval(timer);timer=null;this.innerHTML="&#9654; Play";return;}
  this.innerHTML="&#10074;&#10074; Pause";
  if(+slider.value>=E.length-1) slider.value=0;
  timer=setInterval(()=>{ if(+slider.value>=E.length-1){this.click();return;} slider.value=+slider.value+1; draw(+slider.value,true);},2200);
};
let start = Math.max(0,E.findIndex(e=>e.event_id===focus));
map.setView([35.3,137.5],7);
slider.value = start; draw(start, !!focus);
if(params.get("embed")==="1"){document.getElementById("side").style.display="none";document.getElementById("main").style.gridTemplateColumns="1fr";map.invalidateSize();}
</script></body></html>
"""


def build_family_html(family, sources):
    F = {p["person_id"]: p for p in family}
    S = {s["source_id"]: s["citation"] for s in sources}

    def dates(p):
        b, d = p["born"] or "?", p["died"] or "?"
        return f"{b}&ndash;{d}"

    def card(p, cls=""):
        note = f'<div class="n">{html.escape(p["note"])}</div>' if p["note"] else ""
        return (f'<div class="card {cls}"><div class="r">{html.escape(p["relation"])}</div>'
                f'<div class="nm">{html.escape(p["name_romaji"])}</div><div class="ja">{html.escape(p["name_japanese"])}</div>'
                f'<div class="d">{dates(p)}</div>{note}</div>')

    kids = lambda pid: sorted([p for p in family if p["father_id"] == pid], key=lambda p: p["born"] or "9999")
    consorts = [p for p in family if p["spouse_of"] == "ieyasu"]
    groups = []
    for c in consorts:
        ch = [k for k in kids("ieyasu") if k["mother_id"] == c["person_id"]]
        inner = "".join(
            f'<li>{card(k, "heir" if k["person_id"]=="hidetada" else "")}'
            + (f'<ul>{"".join("<li>"+card(g)+"</li>" for g in kids(k["person_id"]))}</ul>' if kids(k["person_id"]) else "")
            + "</li>" for k in ch)
        groups.append(f'<li>{card(c, "spouse")}{"<ul>"+inner+"</ul>" if inner else ""}</li>')
    half = "".join(f"<li>{card(F[x])}</li>" for x in ("yasumoto", "katsutoshi", "sadakatsu"))
    used = sorted({s for p in family for s in split(p["source_ids"])})
    src = "".join(f"<li><b>{s}</b> {html.escape(S[s])}</li>" for s in used)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Tokugawa Ieyasu - family tree</title>
<style>
:root{{--bg:#1d1e20;--panel:#2a2b2f;--ink:#dadadb;--muted:#9b9c9d;--accent:#c9a227;--line:#55565c}}
body{{margin:0;background:var(--bg);color:var(--ink);font:13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding:16px}}
h1{{font-size:16px;margin:0 0 4px}}p.lead{{color:var(--muted);margin:0 0 14px;max-width:70em}}
.tree{{overflow-x:auto;padding-bottom:12px}}.tree>ul{{width:max-content;margin:0 auto;justify-content:flex-start}}.couple{{display:inline-flex;gap:6px;align-items:flex-start}}
.tree ul{{padding-top:16px;position:relative;display:flex;justify-content:center;margin:0;padding-left:0}}
.tree li{{list-style:none;text-align:center;position:relative;padding:16px 4px 0}}
.tree li::before,.tree li::after{{content:"";position:absolute;top:0;right:50%;border-top:1px solid var(--line);width:50%;height:16px}}
.tree li::after{{right:auto;left:50%;border-left:1px solid var(--line)}}
.tree li:only-child::after,.tree li:only-child::before{{display:none}}.tree li:only-child{{padding-top:0}}
.tree li:first-child::before,.tree li:last-child::after{{border:0 none}}
.tree li:last-child::before{{border-right:1px solid var(--line);border-radius:0 5px 0 0}}
.tree li:first-child::after{{border-radius:5px 0 0 0}}
.tree ul ul::before{{content:"";position:absolute;top:0;left:50%;border-left:1px solid var(--line);height:16px}}
.card{{display:inline-block;background:var(--panel);border:1px solid #3a3a40;border-radius:7px;padding:6px 8px;min-width:104px;max-width:138px}}
.card .r{{color:var(--muted);font-size:10.5px;text-transform:uppercase;letter-spacing:.04em}}
.card .nm{{font-weight:600}}.card .ja{{color:#bdbdbd}}.card .d{{color:var(--accent);font-variant-numeric:tabular-nums}}
.card .n{{color:var(--muted);font-size:11px;margin-top:3px}}
.card.self{{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}}.card.heir{{border-color:#5b9bd5}}.card.spouse{{border-style:dashed}}
.side{{display:flex;gap:16px;flex-wrap:wrap;justify-content:center;margin:10px 0 4px}}
.side .box{{border:1px dashed var(--line);border-radius:8px;padding:8px}}
.side .box h3{{font-size:12px;color:var(--muted);margin:0 0 6px;font-weight:500}}
.side ul{{display:flex;gap:6px;padding:0;margin:0;list-style:none}}
ol.src{{color:var(--muted);font-size:12px;max-width:70em}}
</style></head><body>
<h1>Tokugawa Ieyasu (1543&ndash;1616): family tree</h1>
<p class="lead">Selected: ancestors, principal wives and the consorts who bore children, the sons and daughters who survived childhood, and three grandchildren of political importance. Children are grouped under their mother (dashed boxes). Gold = Ieyasu, blue = successor. Infants Matsuchiyo (1594&ndash;99), Senchiyo (1595&ndash;1600), Matsuhime and Ichihime are omitted. Dates are Western years; some consorts' birth years are unknown (?).</p>
<div class="tree"><ul><li>{card(F["kiyoyasu"])}<ul><li><div class="couple">{card(F["hirotada"])}{card(F["odai"],"spouse")}</div>
<ul><li>{card(F["ieyasu"],"self")}<ul>{"".join(groups)}</ul></li></ul></li></ul></li></ul></div>
<div class="side"><div class="box"><h3>Mother's second marriage: Odai &times; Hisamatsu Toshikatsu &rarr; half-brothers (given the Matsudaira name)</h3><ul>{card(F["hisamatsu"])}{half}</ul></div>
<div class="box"><h3>Maternal grandfather</h3><ul>{card(F["mizuno_tadamasa"])}</ul></div></div>
<h3 style="font-size:13px">Sources</h3><ol class="src">{src}</ol>
<p class="lead">Data: family.csv in /data/other/ieyasu/. Birth order numbers follow the conventional count (sons 7 and 8 died in childhood).</p>
</body></html>"""


def main():
    events, places, moves = load("events.csv"), load("places.csv"), load("movements.csv")
    names, family, sources = load("names.csv"), load("family.csv"), load("sources.csv")
    errs = validate(events, places, moves, names, family, sources)
    if errs:
        print("\n".join(errs)); sys.exit(1)
    data = {"events": events, "places": places, "movements": moves, "names": names,
            "family": family, "sources": sources}
    (HERE / "ieyasu_dataset.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    (HERE / "ieyasu_events.geojson").write_text(json.dumps(build_geojson(events, places, moves), ensure_ascii=False), encoding="utf-8")
    slim = {k: data[k] for k in ("events", "places", "movements")}
    (HTML_DIR / "ieyasu-map.html").write_text(MAP_TEMPLATE.replace("__DATA__", json.dumps(slim, ensure_ascii=False)), encoding="utf-8")
    (HTML_DIR / "ieyasu-family-tree.html").write_text(build_family_html(family, sources), encoding="utf-8")
    approx = sum(p["coord_source"].startswith("approx") for p in places)
    print(f"OK: {len(events)} events, {len(places)} places ({approx} approximate), {len(moves)} movements, "
          f"{len(names)} names, {len(family)} people, {len(sources)} sources")


if __name__ == "__main__":
    main()
