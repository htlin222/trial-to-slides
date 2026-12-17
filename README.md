<p align="center">
<img src="docs/banner.png" width="100%" alt="trial-to-slides: converts a clinical trial paper into an editable PowerPoint deck, with an illustrative Kaplan-Meier curve and forest plot">
</p>

<h1 align="center">trial-to-slides: clinical trial paper to PowerPoint</h1>

<p align="center">
<a href="https://github.com/htlin222/trial-to-slides/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/htlin222/trial-to-slides?color=006F78"></a>
<a href="https://github.com/htlin222/trial-to-slides/actions/workflows/release.yml"><img alt="Release workflow status" src="https://github.com/htlin222/trial-to-slides/actions/workflows/release.yml/badge.svg?branch=main"></a>
<a href="https://github.com/htlin222/trial-to-slides/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/htlin222/trial-to-slides?color=006F78"></a>
<a href="https://github.com/htlin222/trial-to-slides/forks"><img alt="GitHub forks" src="https://img.shields.io/github/forks/htlin222/trial-to-slides?color=006F78"></a>
<a href="https://github.com/htlin222/trial-to-slides/issues"><img alt="Open issues" src="https://img.shields.io/github/issues/htlin222/trial-to-slides?color=006F78"></a>
<a href="https://github.com/htlin222/trial-to-slides/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/htlin222/trial-to-slides?color=006F78"></a>
<a href="https://github.com/htlin222/trial-to-slides"><img alt="Repository size" src="https://img.shields.io/github/repo-size/htlin222/trial-to-slides?color=006F78"></a>
</p>
<p align="center">
<a href="SKILL.md"><img alt="Claude skill" src="https://img.shields.io/badge/Claude-skill-006F78?logo=claude&logoColor=white"></a>
<a href="#install"><img alt="Works in Claude Code" src="https://img.shields.io/badge/Claude_Code-ready-006F78"></a>
<a href="#what-the-deck-contains"><img alt="Output: editable PowerPoint" src="https://img.shields.io/badge/output-editable_.pptx-006F78"></a>
<a href="#what-the-deck-contains"><img alt="Output: transparent PNG figures" src="https://img.shields.io/badge/figures-transparent_PNG_1920x1080-006F78"></a>
<a href="#what-it-does"><img alt="Speaker notes in Traditional Chinese" src="https://img.shields.io/badge/notes-繁體中文-006F78"></a>
</p>
<p align="center">
<a href="https://github.com/gitbrent/PptxGenJS"><img alt="Node.js with pptxgenjs" src="https://img.shields.io/badge/Node.js-pptxgenjs-111111?logo=nodedotjs&logoColor=white"></a>
<a href="#install"><img alt="Python 3" src="https://img.shields.io/badge/Python-3-111111?logo=python&logoColor=white"></a>
<a href="#install"><img alt="NumPy and Pillow" src="https://img.shields.io/badge/NumPy-Pillow-111111?logo=numpy&logoColor=white"></a>
<a href="#install"><img alt="Rendered with LibreOffice" src="https://img.shields.io/badge/LibreOffice-render-111111?logo=libreoffice&logoColor=white"></a>
<a href="scripts/render.sh"><img alt="Bash build script" src="https://img.shields.io/badge/Bash-script-111111?logo=gnubash&logoColor=white"></a>
</p>
<p align="center">
<a href="#themes"><img alt="Journal themes: NEJM, JAMA, The Lancet, JCO" src="https://img.shields.io/badge/themes-NEJM_%7C_JAMA_%7C_Lancet_%7C_JCO-006F78"></a>
<a href="#what-it-does"><img alt="ASCO, ESMO and ASH meeting style" src="https://img.shields.io/badge/style-ASCO_|_ESMO_|_ASH-555555"></a>
<a href="#what-the-deck-contains"><img alt="Kaplan-Meier survival curves" src="https://img.shields.io/badge/chart-Kaplan--Meier-555555"></a>
<a href="#what-the-deck-contains"><img alt="Subgroup forest plots" src="https://img.shields.io/badge/chart-forest_plot-555555"></a>
<a href="#what-the-deck-contains"><img alt="Adverse event plots" src="https://img.shields.io/badge/chart-adverse_events-555555"></a>
<a href="#who-it-is-for"><img alt="For journal club" src="https://img.shields.io/badge/use-journal_club-555555"></a>
<a href="#who-it-is-for"><img alt="Oncology and hematology" src="https://img.shields.io/badge/field-oncology_|_hematology-555555"></a>
</p>

**trial-to-slides** is a Claude skill that converts one clinical trial paper into a conference-style PowerPoint deck for journal club, teaching or a department meeting. Paste the article text with its figures and tables. The output is an editable `.pptx` with speaker notes and a set of transparent PNG figures, including redrawn Kaplan–Meier curves and forest plots.

把一篇臨床試驗論文（全文、figure、table）轉成 ASCO／ESMO／ASH 風格的 PowerPoint 期刊簡報，附繁體中文學術講稿。

[Themes](#themes) · [Deck contents](#what-the-deck-contains) · [Install](#install) · [Use](#use) · [Questions](#questions) · [Limits](#limits)

## Themes

The same trial in each theme. Every image shows the survival curve, baseline table and subgroup forest plot.

### Default: `--theme mono`

![Default black and white PowerPoint theme with one teal highlight: Kaplan-Meier curve, baseline table and forest plot](docs/theme-mono.png)

Black and white, with teal for the experimental group and the key finding. Use `--theme bw` to leave out the teal.

### NEJM style: `--theme nejm`

![NEJM style PowerPoint slides: blue and red Kaplan-Meier curves, boxed baseline table with cream rows, forest plot with black squares](docs/theme-nejm.png)

Serif titles, boxed tables with cream rows, black squares and a diamond for the overall estimate.

### JAMA style: `--theme jama`

![JAMA style PowerPoint slides: red and slate Kaplan-Meier curves with gridlines, table with red top rule, forest plot with hairlines](docs/theme-jama.png)

Light gridlines, tables with a red top rule, P values without a leading zero.

### Lancet style: `--theme lancet`

![Lancet style PowerPoint slides: blue and red Kaplan-Meier curves, plain table, forest plot with boxed points and raised decimal points](docs/theme-lancet.png)

Light titles, tables without row lines, raised decimal points, "Favours" in forest plots.

### JCO style: `--theme jco`

![Journal of Clinical Oncology style PowerPoint slides: blue and dark red Kaplan-Meier curves with a proportion axis, ruled gray table, forest plot with blue circles](docs/theme-jco.png)

Survival as a proportion, ruled gray tables, blue circles with capped intervals, pale blue flow boxes.

### Choose a theme

Ask for it in Claude ("use the NEJM theme"), or build with:

```bash
bash scripts/render.sh --theme nejm
```

Journal themes need their Google Fonts on the computer that opens the deck. `bash scripts/fonts.sh nejm` installs them on macOS or Linux; on Windows, install them from Google Fonts. Add `--office-fonts` to use Office fonts instead, or `--font "Name"` for any other typeface.

[references/themes.md](references/themes.md) names the colours, fonts and the published table or figure behind each element, and says which ones could not be checked.

## What it does

- Writes each slide title as the slide's main finding, in a full academic sentence.
- Uses black, gray and white by default, with teal only for the experimental group's data and the point stated in the title. Journal themes are optional.
- Gives every table, figure and chart a reference to its place in the paper, such as Table 2 or Figure 3A, and warns when one is missing.
- Draws everything as native PowerPoint shapes and tables, so it can be edited. Teal is a theme colour and can be changed once for the whole deck.
- Reads survival curves off the published figure, then checks them against the published estimates.
- Checks patient counts and percentages, and lists inconsistencies found in the paper.
- Asks a separate agent to compare the finished slides with the source.

Slides are in English and speaker notes are in Traditional Chinese. Change this in `SKILL.md`.

## What the deck contains

| Part | Slides |
|---|---|
| Design | Background, trial design, regimen schedule, patient flow, baseline characteristics |
| Efficacy | Kaplan–Meier curves with numbers at risk, response rates, subgroup forest plots |
| Safety | Adverse events by group and grade |
| Interpretation | Strengths and limitations, conclusions |

The slides follow what the paper reports. The worked example has 22.

| Patient flow | Adverse events |
|---|---|
| ![CONSORT-style patient flow slide](docs/patient-flow.jpg) | ![Adverse event comparison slide by treatment group](docs/adverse-events.jpg) |

## Who it is for

- Physicians, fellows and residents who present trials at journal club.
- Pharmacists, nurses and educators who teach from published trials.
- Researchers who need editable trial figures for a talk.

The examples come from oncology and hematology. Any randomized trial with two groups and time-to-event endpoints fits the same layout.

## Install

Claude Code:

```bash
git clone https://github.com/htlin222/trial-to-slides ~/.claude/skills/trial-to-slides
```

Claude app: download [`trial-to-slides.skill`](https://github.com/htlin222/trial-to-slides/releases/latest/download/trial-to-slides.skill) and upload it as a skill, if your plan or organization allows it.

Requirements: Node.js with `pptxgenjs`; Python 3 with `numpy`, `Pillow` and `markitdown[pptx]` (and `fonttools` for journal themes); LibreOffice; `pdftoppm`; `rsvg-convert`; `zip`.
The PNG figures use the Inter font. The deck uses Arial unless a journal theme is chosen. If Claude's `pptx` skill is present, the finished file is also validated with it.

## Use

Attach the article text and the figure and table images, then say `trial-to-slides`, or「把這篇 trial 做成 pptx」.

To build the worked example by hand:

```bash
npm install -g pptxgenjs && export NODE_PATH="$(npm root -g)"
cp -r assets/example /tmp/demo && cd /tmp/demo
JP=~/.claude/skills/trial-to-slides/scripts/ bash ~/.claude/skills/trial-to-slides/scripts/render.sh
```

## Repository contents

| Path | Purpose |
|---|---|
| `SKILL.md` | Workflow, and rules for titles, colour and data |
| `scripts/lib.js` | Drawing library: one call gives a PowerPoint shape and its SVG twin |
| `scripts/components.js` | Survival curves, forest plots, adverse-event plots, bar charts, conclusions |
| `scripts/themes.js`, `scripts/fonts.sh` | Themes and their fonts |
| `scripts/digitize_km.py` | Reads survival curves from a figure image |
| `scripts/render.sh` | Builds the deck, exports PNGs and contact sheets |
| `references/` | Component reference, theme sources and review prompt |
| `assets/example/` | Complete worked example |

## Questions

**Can the charts be edited in PowerPoint?**
Yes. Curves, forest plots and tables are native shapes and tables. They are not pictures, and they are not linked to an Excel sheet.

**Can the highlight colour be changed?**
Yes. Teal is accent 1 of the deck theme, so one change in PowerPoint's theme colours updates every slide.

**How are the Kaplan–Meier curves redrawn?**
`scripts/digitize_km.py` reads each curve from the figure image by colour. The result is checked against the survival estimates in the text.

**Can the speaker notes be in English?**
Yes. Change the language rule in `SKILL.md`.

**這個 skill 適合什麼場合？**
適合期刊討論會（journal club）、科內教學與臨床試驗報告。每張投影片的標題即該頁的主要發現，講稿為繁體中文學術敘述。

## Limits

- Designed for randomized trials with two groups. Other designs need changes to the charts.
- Redrawn curves approximate the published figure. They are not patient-level data and must not be used for reanalysis.
- Check every number against the paper before presenting. The output is for education, not clinical guidance.

## Example data

The example summarizes results reported by Wouters BJ, et al. Ivosidenib and Intensive Chemotherapy in *IDH1*-Mutant Acute Myeloid
Leukemia. N Engl J Med 2026. DOI: [10.1056/NEJMoa2612594](https://doi.org/10.1056/NEJMoa2612594). Slides and charts were redrawn; no
article text or original figures are included. This project is not affiliated with the authors, the journal or the sponsor.

## Acknowledgement

The idea for this skill was inspired by [Clinical Care Options, part of Decera Clinical Education](https://deceraclinical.com/education/content/about-us), which offers clinicians downloadable, editable slide sets. This is an independent project. It uses none of their materials and is not affiliated with or endorsed by them.

NEJM, JAMA and Lancet theme colours are from [ggsci](https://nanx.me/ggsci/) by Nan Xiao. NEJM, JAMA, The Lancet and Journal of Clinical Oncology are named only to describe a visual style. The themes use no logo or licensed font, and the journals have not reviewed or endorsed them.

## Releases

Work happens on `develope`. Each push to `main` packages the skill, builds the example deck in every theme, and publishes a release with `trial-to-slides.skill` attached.

## Contributing

Bug reports and suggestions are welcome in [Issues](https://github.com/htlin222/trial-to-slides/issues). Please do not upload copyrighted article text or figures.
