---
name: trial-to-slides
description: Turn one clinical trial paper into an ASCO/ESMO/ASH-style PowerPoint deck. Use when the user pastes or attaches a journal article's full text with its figures and tables and wants a pptx, slides or journal deck, or says trial-to-slides, journal-pptx, 期刊簡報, 把這篇 trial 做成 pptx. Produces editable black-and-white slides with one teal highlight per slide, titles that state the finding, redrawn survival curves and forest plots, Traditional Chinese academic speaker notes, and transparent PNG figures. Optional journal themes with --theme nejm, jama, lancet or jco. Not for seminars built from several sources or pharma decks (use seminar) or for a single concept diagram (use minimal-concept-diagram).
---

# Trial to slides

Input: article text plus figure and table images. Output: `<trial>.pptx` (editable, speaker notes) and a zip of transparent 1920x1080 PNGs.
The user named PowerPoint, so deliver the files; do not swap in another format. Start working at once; do not ask for a plan to be approved.

## Workflow

1. **Inventory.** List what the text, figures and tables give. If a figure or table was not supplied, build without it, and say what is
   missing. Never draw a survival curve without its figure. Fill a gap from ClinicalTrials.gov, PubMed or meeting reports only if it
   matters, and cite that source in the footer of the slide.
2. **Reconcile.** Before building, check: flow counts add up in each group; table percentages match counts; events in text, figures and
   tables agree; interim versus updated estimates are not mixed. Keep a list of discrepancies in the paper for the reply and notes.
3. **Digitize curves** with `scripts/digitize_km.py` (usage in its header; sample the curve colours from the image first). Compare
   landmark estimates and medians with the paper; accept within about 0.3 points. Plot the result once and look at it.
4. **Build.** Copy `assets/example/` to the working folder, point `D` at this skill's `scripts/`, and replace all content.
   Read `references/components.md` first. Never leave content from the example in the new deck.
5. **Render** with `bash <skill>/scripts/render.sh [--theme mono|bw|nejm|jama|lancet|jco]`. Look at every `grid*.png` and at the PNGs. Fix overlaps, overflow, orphan words.
6. **Independent review** with `references/review-prompt.md` (the user wants this every time). Fix, re-render, look again.
7. **Deliver** both files with SendUserFile and reply as described below.

Needs node with pptxgenjs, python3 with numpy, Pillow and `markitdown[pptx]` (and fonttools for journal themes), LibreOffice, pdftoppm, rsvg-convert. If one is missing, install it.

## Slide plan

Cover each question once, skipping what the paper does not support. Main talk: cover, rationale, design, eligibility, regimen with
days and doses, end points, statistics, patient flow, baseline, primary end point, key secondary end points, response, subgroups,
safety overview, common grade 3 or higher events, events of special interest, limitations, conclusions. Backup: regimen table, discontinuation
reasons, treatment-related events, alternative definitions. No agenda and no index slide: the user adds and removes pages. For the same
reason never write a slide number in text or notes.

## Titles and wording (the user corrected these)

- The title is the key point of the slide: one full academic sentence with subject, verb and finding, in the style of an NEJM results
  sentence. "Overall survival was significantly longer with ivosidenib than with placebo", not "OS: a clear win" or "Key takeaways".
- No "Topic: phrase" titles, questions, slogans or colloquial labels. Use field terms: stratification factors, key exclusion
  criteria, no. at risk, percentage points. Two lines at most, no single word on the second line.
- Write drug names in full ("pembrolizumab", not "pembro"). Gene names in italics with `*IDH1*`; proteins and inhibitors upright.
- Match the strength of the paper. "Generally consistent across subgroups" is not "works in all". If a CI crosses the null in a small
  subgroup, say so. Immature data are called immature.
- Define every abbreviation and symbol on the slide or in its footer.
- Slides in English; speaker notes in formal Traditional Chinese, as a spoken academic report. Mark opinions that are not in the paper
  as ［講者評論］ and own calculations as 自行計算. Leave a placeholder for speaker name and disclosures in the cover notes only.

## Themes and references

- A deck built with a theme other than `mono` is saved as `<file>-<theme>.pptx`.
- Default `mono`: black and white with one teal highlight. Use a journal theme when the user says `--theme nejm`, "NEJM style", "Lancet 風格"
  and so on. Do not switch to the theme of the journal that published the paper unless asked.
- `references/themes.md` gives the colours, fonts and the measured source of every element. Read it before changing or adding a theme:
  each value needs a published figure or page as its reference.
- Journal themes use Google Fonts, which `scripts/fonts.sh` installs here. Tell the user to install them too (send the font files or
  the Google Fonts names), or build with `--office-fonts`. `--font "Name"` changes the typeface in any theme.
- In hand-built charts draw the control group with `ctlFill`, `ctlEdge` and `ctlText` (or the older `ctrlFill`, `ctrlLine`, `ctrlText`), never
  `white` or `gray`, so that it follows the theme.
- Never add a journal's logo or masthead, and never present a deck as issued by the journal.
- Every table, figure and chart carries a reference to its place in the paper through `ref` ("Table 2", "Figure 3A", "Methods, Treatment").
  Data from another source need that source in full. Fix every "No reference" warning before delivery.

## Teal (the key colour)

In a journal theme read "teal" below as the key colour of that theme, and the control group takes the control colour.

Black, gray and white, plus teal 006F78 used for two things only:
1. the experimental group's data in every chart (control is white or gray);
2. the one point the title states: its number, table row, card or P value.
Titles stay black. One focus per slide. If the finding is "no difference", teal marks only the group colour. Teal is theme accent 1, so the
deck can be recoloured in PowerPoint. If the user asks for pure black and white, use `--theme bw`.

## Data rules

- Centre error bars on their bars. Use one scale for panels that are compared side by side.
- Calculate differences from counts, not from rounded percentages.
- Inhibition is a T-bar, not an arrow. Arrows from several boxes must start from all of them. Lines are only horizontal or vertical.
- Deaths listed among responders may be deaths without relapse: check against the event total before labelling them.
- State on the slide: post hoc analyses, unadjusted CIs, calculated values, descriptive comparisons, curves redrawn from a figure.
- Conclusions include the main harm, not only efficacy. Disclose design issues an audience would raise, such as interim timing, crossover,
  and unblinded data seen by the monitoring board.

## Reply

In the user's language, short: what the deck covers (small table), then points to know before presenting: missing figures, discrepancies in
the paper, inferences, presenter comments, disclosures to add. Say the review result plainly. Mention slides by topic, and by
number only in the reply.
