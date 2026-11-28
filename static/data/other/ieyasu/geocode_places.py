#!/usr/bin/env python3
"""Geocode Ieyasu gazetteer against OpenStreetMap (Nominatim).

Reads places_input.csv, queries Nominatim for each osm_query (Japanese name),
and accepts the OSM point only if it lies within MAX_KM of the hand-entered
approximate coordinate (guards against same-name sites elsewhere in Japan).
Writes places.csv with coordinate provenance for every row.

Nominatim usage policy: 1 request/second, identifying User-Agent.
Data (c) OpenStreetMap contributors, ODbL 1.0.
"""
import csv, json, math, sys, time, urllib.parse, urllib.request
from pathlib import Path

HERE = Path(__file__).parent
MAX_KM = 5.0
UA = "historical-gazetteer-check/1.0"


def km(a, b, c, d):
    r = 6371.0
    p1, p2 = math.radians(a), math.radians(c)
    dp, dl = p2 - p1, math.radians(d - b)
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(h))


def lookup(q):
    url = "https://nominatim.openstreetmap.org/search?" + urllib.parse.urlencode(
        {"q": q, "format": "json", "limit": 5, "countrycodes": "jp"})
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.load(r)


def main():
    rows = list(csv.DictReader(open(HERE / "places_input.csv", encoding="utf-8")))
    out = []
    for row in rows:
        alat, alon = float(row["approx_lat"]), float(row["approx_lon"])
        best = None
        # osm_query may hold several '|'-separated alternatives, tried in order.
        # A hit must be within MAX_KM of the manual point AND its OSM name must
        # share the first two characters of the query (rejects unrelated
        # features that merely happen to be nearby).
        for q in row["osm_query"].split("|"):
            try:
                for hit in lookup(q):
                    d = km(alat, alon, float(hit["lat"]), float(hit["lon"]))
                    name = hit.get("name", "") or hit.get("display_name", "")
                    if d <= MAX_KM and q[:2] in name and (best is None or d < best[0]):
                        best = (d, hit)
            except Exception as e:  # network or parse failure -> keep approx
                print(f"  ! {row['place_id']}: {e}", file=sys.stderr)
            time.sleep(1.1)
            if best:
                break
        rec = {k: row[k] for k in ("place_id", "name_en", "name_ja", "province", "note")}
        if best:
            d, hit = best
            rec.update(lat=round(float(hit["lat"]), 5), lon=round(float(hit["lon"]), 5),
                       coord_source="OpenStreetMap/Nominatim",
                       osm_ref=f"{hit['osm_type']}/{hit['osm_id']}",
                       osm_name=hit.get("name", ""), offset_km=round(d, 2))
        else:
            rec.update(lat=alat, lon=alon, coord_source="approximate (manual, from site maps)",
                       osm_ref="", osm_name="", offset_km="")
        print(f"{rec['place_id']:20s} {rec['coord_source'][:13]:13s} {rec['osm_ref']:22s} {rec['offset_km']}")
        out.append(rec)
    with open(HERE / "places.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(out[0].keys()))
        w.writeheader()
        w.writerows(out)


if __name__ == "__main__":
    main()
