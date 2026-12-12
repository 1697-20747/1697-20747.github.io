"""
Monthly refresh of the BoE yield curve player (interest-rates-are-interesting post).

1. Downloads the BoE nominal month-end yield curve zip and the Bank Rate history.
2. Extracts any spot-curve month ends newer than the master CSV.
3. If there are new rows: rebuilds master CSV, GIF and player (frames + dials) via
   boe_spot_curve_animation.py, copies outputs into static/ and public/, and updates
   the "latest data" line in the post.

Exit codes: 0 = updated, 3 = no new data (nothing changed), other = error.
Usage: python boe_monthly_update.py <site root>
"""
import datetime as dt
import glob, io, os, re, shutil, subprocess, sys, tempfile, urllib.request, zipfile

import openpyxl
import pandas as pd

ROOT = os.path.abspath(sys.argv[1])
ECON = os.path.join(ROOT, 'static/data/economics')
MASTER = os.path.join(ECON, 'BoE_Spot_Curve_Master.csv')
BANK_RATE = os.path.join(ECON, 'BoE_Bank_Rate_changes.csv')
PLAYER = os.path.join(ROOT, 'static/tools/yield_curve_player.html')
POST = os.path.join(ROOT, 'content/blog/economics/interest-rates-are-interesting.md')
ZIP_URL = 'https://www.bankofengland.co.uk/-/media/boe/files/statistics/yield-curves/glcnominalmonthedata.zip'
BR_URL = 'https://www.bankofengland.co.uk/-/media/boe/files/monetary-policy/baserate.xls'
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh) blog-data-refresh'}
MONTHS = {m: i for i, m in enumerate(
    ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'], 1)}


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
        return r.read()


def new_spot_rows(last_date):
    z = zipfile.ZipFile(io.BytesIO(fetch(ZIP_URL)))
    names = [n for n in z.namelist() if 'to present' in n and n.endswith('.xlsx')]
    if not names:
        raise SystemExit(f'No "to present" workbook in BoE zip: {z.namelist()}')
    wb = openpyxl.load_workbook(io.BytesIO(z.read(names[0])), read_only=True, data_only=True)
    rows = [r for r in wb['4. spot curve'].iter_rows(values_only=True)
            if isinstance(r[0], dt.datetime) and r[0] > last_date]
    return [[(r[0] - dt.datetime(1899, 12, 30)).days] + [('' if v is None else v) for v in r[1:81]]
            for r in rows], [r[0].date() for r in rows]


def bank_rate_changes():
    wb = openpyxl.load_workbook(io.BytesIO(fetch(BR_URL)), read_only=True, data_only=True)
    out, year = [], None
    for r in wb['HISTORICAL SINCE 1694'].iter_rows(values_only=True):
        y, d, m, rate = r[0], r[1], r[2], r[3]
        if isinstance(y, (int, float)):
            year = int(y)
        if (year and isinstance(d, (int, float)) and isinstance(m, str)
                and m.strip()[:3].lower() in MONTHS and isinstance(rate, (int, float))):
            out.append((pd.Timestamp(year, MONTHS[m.strip()[:3].lower()], int(d)), float(rate)))
    s = pd.DataFrame(out, columns=['Date', 'BankRate'])
    if len(s) < 500 or s.BankRate.max() < 17:
        raise SystemExit(f'Bank Rate sheet looks wrong ({len(s)} rows); not updating')
    return s


def main():
    master = pd.read_csv(MASTER, index_col=0, parse_dates=True)
    last = master.index.max().to_pydatetime()
    rows, dates = new_spot_rows(last)
    if not rows:
        print(f'No new month ends after {last.date()}; nothing to do')
        return 3
    print('New month ends:', dates)

    bank_rate_changes().to_csv(BANK_RATE, index=False)
    tag = dates[-1].strftime('%Y-%m')
    new_csv = os.path.join(ECON, f'BoE_spot_new_rows_{tag}.csv')
    pd.DataFrame(rows).to_csv(new_csv, header=False, index=False)

    with tempfile.TemporaryDirectory() as out:
        subprocess.run([sys.executable, os.path.join(ECON, 'boe_spot_curve_animation.py'),
                        MASTER, new_csv, PLAYER, out, BANK_RATE], check=True)
        for name, dests in {
            'BoE_Spot_Curve_Master.csv': ['static/data/economics', 'public/data/economics'],
            'yield_curve_player.html': ['static/tools', 'public/tools'],
            '10_spot_curve_animation.gif': ['static/images/economics', 'public/images/economics'],
        }.items():
            for d in dests:
                os.makedirs(os.path.join(ROOT, d), exist_ok=True)
                shutil.copy2(os.path.join(out, name), os.path.join(ROOT, d, name))
    for d in ['public/data/economics']:
        shutil.copy2(BANK_RATE, os.path.join(ROOT, d))

    # Latest-data line under the player (between markers, inserted once after the iframe).
    post = open(POST).read()
    spot = pd.read_csv(MASTER, index_col=0, parse_dates=True)
    br = pd.read_csv(BANK_RATE, parse_dates=['Date']).set_index('Date')['BankRate'].sort_index()
    end = spot.index.max()
    line = (f'<!-- boe-auto:start -->\n*Latest data: month end {end.strftime("%d %b %Y")} '
            f'(Bank Rate {br[:end].iloc[-1]:.2f}%, 5yr {spot["5.0"].iloc[-1]:.2f}%, '
            f'10yr {spot["10.0"].iloc[-1]:.2f}%). Refreshed automatically each month from the '
            f'Bank of England release; last run {dt.date.today().strftime("%d %b %Y")}.*\n'
            f'<!-- boe-auto:end -->')
    if '<!-- boe-auto:start -->' in post:
        post = re.sub(r'<!-- boe-auto:start -->.*?<!-- boe-auto:end -->', line, post, flags=re.S)
    else:
        i = post.index('src="/tools/yield_curve_player.html"')
        j = post.index('</iframe>', i) + len('</iframe>')
        post = post[:j] + '\n\n' + line + post[j:]
    open(POST, 'w').write(post)
    print('Post line:', line.splitlines()[1])
    return 0


if __name__ == '__main__':
    sys.exit(main())
