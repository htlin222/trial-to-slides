# trial-to-slides

A Claude skill that turns one clinical trial paper into a conference-style PowerPoint deck.
Paste the article text with its figures and tables; get an editable `.pptx` with speaker notes and a set of transparent PNG figures.

把一篇臨床試驗論文（全文、figure、table）轉成 ASCO／ESMO／ASH 規格的 PowerPoint，附繁體中文學術講稿。

| | |
|---|---|
| ![Event-free survival](docs/event-free-survival.jpg) | ![Patient flow](docs/patient-flow.jpg) |
| ![Subgroups](docs/subgroups.jpg) | ![Adverse events](docs/adverse-events.jpg) |

## What it does

- Writes each slide title as the slide's main finding, in a full academic sentence.
- Uses black, gray and white, with teal only for the experimental group's data and the point stated in the title.
- Draws everything as native PowerPoint shapes and tables, so it can be edited. Teal is a theme colour and can be changed once for the whole deck.
- Reads survival curves off the published figure, then checks them against the published estimates.
- Checks patient counts and percentages, and lists inconsistencies found in the paper.
- Asks a separate agent to compare the finished slides with the source.

Slides are in English and speaker notes are in Traditional Chinese. Change this in `SKILL.md`.

## Install

Claude Code:

```bash
git clone https://github.com/htlin222/trial-to-slides ~/.claude/skills/trial-to-slides
```

Claude app: zip this folder and upload it as a skill, if your plan or organization allows it.

Requirements: Node.js with `pptxgenjs`; Python 3 with `numpy` and `Pillow`; LibreOffice; `pdftoppm`; `rsvg-convert`; `zip`.
The PNG figures use the Inter font. The deck uses Arial. If Claude's `pptx` skill is present, the finished file is also validated with it.

## Use

Attach the article text and the figure and table images, then say `trial-to-slides`, or「把這篇 trial 做成 pptx」.

To build the worked example by hand:

```bash
npm install -g pptxgenjs && export NODE_PATH="$(npm root -g)"
cp -r assets/example /tmp/demo && cd /tmp/demo
JP=~/.claude/skills/trial-to-slides/scripts/ bash ~/.claude/skills/trial-to-slides/scripts/render.sh
```

## Contents

| Path | Purpose |
|---|---|
| `SKILL.md` | Workflow, and rules for titles, colour and data |
| `scripts/lib.js` | Drawing library: one call gives a PowerPoint shape and its SVG twin |
| `scripts/components.js` | Survival curves, forest plots, adverse-event plots, bar charts, conclusions |
| `scripts/digitize_km.py` | Reads survival curves from a figure image |
| `scripts/render.sh` | Builds the deck, exports PNGs and contact sheets |
| `references/` | Component reference and review prompt |
| `assets/example/` | Complete worked example |

## Limits

- Designed for randomized trials with two groups. Other designs need changes to the charts.
- Redrawn curves approximate the published figure. They are not patient-level data and must not be used for reanalysis.
- Check every number against the paper before presenting. The output is for education, not clinical guidance.

## Example data

The example summarizes results reported by Wouters BJ, et al. Ivosidenib and Intensive Chemotherapy in *IDH1*-Mutant Acute Myeloid
Leukemia. N Engl J Med 2026. DOI: [10.1056/NEJMoa2612594](https://doi.org/10.1056/NEJMoa2612594). Slides and charts were redrawn; no
article text or original figures are included. This project is not affiliated with the authors, the journal or the sponsor.
