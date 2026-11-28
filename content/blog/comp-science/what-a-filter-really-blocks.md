---
title: "What a Filter Really Blocks"
date: 2026-11-28T23:30:00Z
author: "1697-20747"
draft: false
categories: ["comp-science"]
tags: [luckfox, rv1106, buildroot, embedded-linux, sensors, spectroscopy, colour, calibration]
description: "Fifth post in the Luckfox build log. The same board, a new job: a pocket light logger that measures what a lens or filter blocks, band by band, with a live web dashboard, a sensor that turned out not to be the one ordered, and a calibration an amateur can do with a halogen bulb and a cheap lux meter."
summary: "A Luckfox Pico Ultra and a multi-band colour sensor make a lens-filter logger: plug in one USB cable, open a page, record a snapshot with and without a filter. The 'AS7343' that arrived was an AS7341, so the logger now identifies its sensor itself. Three calibration steps, with a halogen bulb and a cheap lux meter, take the readings from relative to roughly ±5-10%. The code is now public."
showToc: true
tocopen: false
cover:
  image: "/images/comp-science/luckfox-light-logger-dashboard.png"
  alt: "The light logger's web dashboard: a log brightness histogram, a 9-band spectrum curve, a colour wheel, and the Record Test Scenario, Live, Sensor and Calibration cards"
  caption: "The dashboard, here running against the logger's built-in simulator with three snapshots: no filter, a blue blocker and amber glasses."
---

*Fifth post in the Luckfox build log (previously:
[Teaching YOLO Your Own Objects]({{< relref "teaching-yolo-your-own-objects.md" >}})).
Same Luckfox Pico Ultra, a different job. The code is public:
[luckfox_tcs34725_histogram](https://github.com/1697-20747/luckfox_tcs34725_histogram).*

---

## The Question

Do blue-light glasses block blue light? Does a pair of amber shooting
glasses cut anything a cheap filter doesn't? Shops make claims about lenses
and filters that are hard to check without a lab. A spectrometer costs
hundreds of pounds; a small multi-band colour sensor costs a few. The idea
was to put one on the Luckfox board and let it answer a narrower question:
**how much of each colour gets through, compared with no filter at all?**

That narrower question turns out to matter, because it's the one a cheap
sensor can answer well. More on that under calibration.

## The Kit

| Part | Job |
|---|---|
| Luckfox Pico Ultra (Rockchip RV1106) | runs the logger and the web page |
| Colour sensor breakout on the header's I2C pins | measures light in 4 to 12 colour bands |
| One USB-C cable to a laptop | power, network and nothing else to install |
| A 3D-printed lid with a filter slot | holds each filter in the same place |

The board runs its own small Buildroot image. Plugged into a laptop it
appears as a USB network adapter, hands the laptop an address, and serves
the dashboard at `luckfox.local`. No app, no Wi-Fi, no password for the page.

## The Sensor That Wasn't

The plan started with a TCS34725, a four-channel (red, green, blue, clear)
sensor, then moved to an AS7343: fourteen channels, twelve of them narrow
colour bands from violet to near infrared. The breakout was bought as an
AS7343.

When it was wired up, it answered at the right I2C address but returned
nothing sensible. Reading its ID register gave `0x24`. That's not an AS7343:
it's an **AS7341**, its older sibling from the same maker, with eight colour
bands plus clear and near-infrared. Same address, same voltage, similar
registers, different chip. Most likely a substitution or a listing error;
either way it's a perfectly good sensor.

So the logger stopped assuming. At start-up it asks whatever is on the bus
who it is and drives it accordingly: TCS34725, AS7341 or AS7343. The AS7341
has six analogue-to-digital converters for ten channels, so each reading
takes two passes through an internal switch matrix (bands 1-4, then 5-8).
That gives about 2.5 readings a second at 100 ms integration. If the right
chip arrives later, it can be swapped in with no change to the software.

The only other hardware trouble was more ordinary. The first I2C reads timed
out because two jumpers were in the wrong row of a 2x5 connector. Later
the same symptom came back when a wire worked loose.

## The Dashboard

Everything happens in one web page that updates several times a second.

- **Log light histogram.** How often the light has been at each brightness,
  on a log scale where each step is ten times brighter. One narrow peak means
  steady light; a wide or double hump means the light changed while you were
  measuring.
- **Spectrum.** The bands joined into a curve from 415 to 910 nm. Each
  filter's curve sits under the no-filter curve; the gap is what it blocks.
- **Colour seen by the sensor.** The curve weighted by the eye's colour
  response (CIE 1931), plotted on a colour wheel and named after the nearest
  of the twelve colours on an artist's wheel. Blue blockers drift towards
  orange; that's the point of them.
- **Record Test Scenario.** Type a label, press record. The logger averages
  the next ten readings into a snapshot and stops by itself. The live charts
  keep running.
- **Datasets.** Every snapshot of the session, with each band as a
  percentage of the reference. That's the transmission table, ready to read.

Each snapshot is a CSV file on the board, a click away from the page, and a
whole session downloads as one CSV. **Save page** keeps a static copy of the
entire dashboard, charts as pictures, to file with the results. **Restart**
and **Shut down** buttons mean the board never needs a terminal.

## Making It Boring

A measuring tool is only useful if you stop thinking about it. Most of the
work after the first readings went there:

- **Unplugging is safe.** Each snapshot is written through to the flash
  storage the moment it ends, and the filesystem recovers on its own after
  a power cut. Shut down is there for tidiness, not safety.
- **It comes back by itself.** The logger starts at boot. If the laptop
  sleeps, the cable is pulled or the board restarts, the open page reconnects
  without a reload.
- **The clock is fixed from the page.** The board has no clock battery. The
  page sends the laptop's time when it connects, and again whenever the board
  comes back, so file dates are right.
- **Any laptop works.** The page needs nothing. The tools log in with an SSH
  key if they have one and fall back to the USB debug link if they don't.

Apart from the loose wires, the board and logger have been dependable
through days of use, redeploys and power cycles. That's why the repository
is now public.

## Calibration With a Halogen Bulb

Out of the box the numbers are relative. The datasheet says why: each
band's sensitivity can differ from the typical value by about ±25% from one
chip to the next, and by up to +35% for some bands. A filter comparison
doesn't care, because the same chip measures with and without the filter
and its quirks cancel in the ratio. Absolute colour and lux do care.

The fix needs no lab, just three things an amateur can get for about
£20-40:

1. **Dark.** Cover the sensor with black tape or foil. The logger records
   the small reading it gets in no light and subtracts it from then on.
2. **A halogen or clear incandescent bulb.** A hot tungsten filament is very
   nearly a *blackbody*: its spectrum is fixed by one number, its colour
   temperature, through Planck's law. Run it at full power in a dark room,
   enter the temperature from the box (2850 K if it doesn't say), and the
   logger works out a correction factor for each band so the measured curve
   matches Planck's.
3. **A basic lux meter, under the same bulb.** Lux meters are calibrated
   with CIE illuminant A, which is a 2856 K tungsten lamp. Under a halogen
   bulb a £20 meter is at its best. Enter its reading and the logger's
   relative brightness becomes lux.

Each step averages ten readings and is saved on the board. Raw counts in the
CSV files stay as measured, and every file notes which calibration it used,
so nothing is lost if a step is redone.

## How Good Is It?

The chip figures are from the AS7343 datasheet (the AS7341 is the same
family). The rest are estimates of how the method behaves, not measurements.

| Quantity | Uncalibrated | Calibrated |
|---|---|---|
| Each band's sensitivity, chip to chip | ±25% | corrected |
| Spectrum shape, band against band | up to ~30% | ~±4-6% at 480-680 nm, ~±8-11% at 415-445 nm, ~±12% at 910 nm |
| Lux | relative only | ~±5% under halogen, ~±10% under LEDs and daylight |
| Changing the gain setting | ±5% per step | still ±5%: keep the gain fixed |
| Filter transmission (with / without) | ±1-3% | ±1-3% |

The calibrated spectrum is limited by how well you know the bulb's
temperature. A ±100 K error tilts the Planck curve by about 11% between
415 nm and 555 nm, and much less across the middle of the range. A
photographic lamp rated at 3200 K, run at its rated voltage, does better than
a household bulb. Dimming a bulb lowers its temperature, so don't.

Some limits don't calibrate away. The sensor looks at a 40° cone, and its
filters shift colour for light arriving at an angle, so keep the geometry the
same between readings. Eight bands each 20-50 nm wide smooth out narrow
spectral lines. And flickering LED lamps want integration times of 100 ms or
more.

The last row of the table is the important one. For the question this
started with, what a filter blocks, the uncalibrated logger is already good
to a few percent, as long as the light is steady and the filter goes back in
the same place. Recording the no-filter reference again at the end checks
both.

## In Short

| | |
|---|---|
| Hardware | Luckfox Pico Ultra, AS7341 (or AS7343 / TCS34725) breakout, one USB cable |
| Readings | 9 bands, 415-910 nm, ~2.5 a second |
| A measurement | one labelled snapshot of 10 readings, a few seconds |
| Output | live dashboard, a CSV per snapshot, a static copy of the page |
| Calibration | tape, a halogen bulb and a £20 lux meter; ±5-10% instead of ±25% |
| Code | [github.com/1697-20747/luckfox_tcs34725_histogram](https://github.com/1697-20747/luckfox_tcs34725_histogram) |

The next step is the measurement it was built for: a drawer full of
sunglasses, blue blockers and camera filters, each against the same bulb.
