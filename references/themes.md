# Themes

`bash scripts/render.sh --theme nejm` or `T2S_THEME=nejm`. List all with `node scripts/themes.js`. Definitions: `scripts/themes.js`.
Add `--office-fonts` to use fonts that ship with Microsoft Office instead of Google Fonts.

| Theme | Experimental / key finding | Control | Title font | Text and chart font |
|---|---|---|---|---|
| `mono` (default) | `006F78` teal | white, gray `999999` | Arial | Arial |
| `bw` | `111111` | white, gray `999999` | Arial | Arial |
| `nejm` | `0072B5` | `BC3C29` | Newsreader | Cabin |
| `jama` | `B24745` | `374E55` | Asap | Asap |
| `lancet` | `00468B` | `ED0000` | Source Sans 3 | Source Sans 3 |
| `jco` | `0073C2` | `A73030` | Arimo | Arimo |

Group colours are values from the NEJM, JAMA, Lancet and JCO palettes of [ggsci](https://nanx.me/ggsci/) (Nan Xiao), read from `R/palettes.R`, commit 37b74f8.
The other colours were sampled from the references below.

## Reference for each element

"Measured" = computed style or pixel colour read on December 17, 2026. "Seen" = read by eye from the published figure.

### NEJM

| Element | Rule in the theme | Reference |
|---|---|---|
| Title type | Serif bold, `1A1A1A` | Measured: heading font "OTNEJMQuadraat" on [NEJMoa2613896](https://www.nejm.org/doi/full/10.1056/NEJMoa2613896) |
| Table and chart type | Humanist sans | Measured: "OTNEJMScalaSansLF" (lining figures), same page |
| Table | Box `636466`, title band `F4EFE9`, alternate rows `FFF7EA` starting with the first | Measured: Table 1 and Table 2, [NEJMoa2612594](https://doi.org/10.1056/NEJMoa2612594). The theme puts the band behind the column heads, since the slide title replaces the table title |
| Survival curve | No gridlines, gray axes, curves labelled directly, bold "No. at Risk" | Seen: Figure 2, same article |
| Group colours | Blue and red | Seen: Figure 2, [NEJMoa1910549](https://doi.org/10.1056/NEJMoa1910549). The 2026 article above uses blue and gray |
| Forest plot | Alternate rows `F1F3F2`, black squares, capped intervals, diamond for overall, dashed line at 1, "... better" | Measured and seen: Figure 3, NEJMoa2612594 |
| Flow diagram | White square-cornered boxes, thin gray line | Seen: Figure 1, same article |

### JAMA

| Element | Rule in the theme | Reference |
|---|---|---|
| Type | One sans family, `333333` | Measured: "Guardian TextSans Web" on [jama.2026.23982](https://doi.org/10.1001/jama.2026.23982) |
| Table | Red rule on top, background `F5F5ED`, black rule under the heads, hairlines between rows | Measured: Tables 1 and 2, same article |
| Survival curve | Light horizontal gridlines, gray axes, regular "No. at risk" | Seen: Figures 2 and 3, [jamanetworkopen.2026.16154](https://doi.org/10.1001/jamanetworkopen.2026.16154) |
| Group colours | Red and slate from the ggsci JAMA palette | Differs from that article, which pairs orange with slate: orange text is too pale on white |
| Forest plot | Hairlines, small squares, intervals without caps, dotted line at 1 (dashed here) | Seen: Figure 4, same article |
| Flow diagram | Boxes filled `ECEFF4` with a gray line | Measured: Figure 1, jama.2026.23982 |
| P values | No zero before the decimal point | Seen: Figures 2 and 3, jamanetworkopen.2026.16154 |

### The Lancet

| Element | Rule in the theme | Reference |
|---|---|---|
| Title type | Sans, regular weight | Measured: "Source Sans Pro" on [S1470-2045(26)00516-4](https://www.thelancet.com/journals/lanonc/article/PIIS1470-2045(26)00516-4/abstract). Source Sans 3 is the current release of the same family |
| Survival curve | No gridlines, black axes, blue and red | Seen: Figure 2, STAMPEDE, Lancet 2022, [PMC8811484](https://pmc.ncbi.nlm.nih.gov/articles/PMC8811484/) |
| Forest plot | No bands, bold subgroup names, gray box with a centre dot, diamond for overall, solid line at 1, "Favours ..." | Seen: Figures 2B and 3, same article |
| Table | One rule under bold heads, no row lines | Taken from the tabular part of Figure 3, same article. Typeset Lancet tables were not available to check |
| Flow diagram | White square-cornered boxes, black line | Seen: Figure 1, same article |
| Numbers | Raised decimal point (0·54), lower-case p | Seen: text and Figure 3, same article |

### JCO

| Element | Rule in the theme | Reference |
|---|---|---|
| Type | Helvetica-like sans | Seen: figures of ADAURA, J Clin Oncol 2023, [PMC10082285](https://pmc.ncbi.nlm.nih.gov/articles/PMC10082285/). The font name was not confirmed, because the journal site was not read |
| Table | Black rule under bold heads, alternate gray rows, rule at the end | Seen: Table 1, same article |
| Survival curve | Blue and dark red, no gridlines, "No. at risk:" in regular weight | Seen: Figure 1, same article |
| Forest plot | Alternate gray rows, blue circles, capped intervals, solid line at 1, dashed line at the overall estimate | Seen: Figure 2, same article |
| Flow diagram | White square-cornered boxes | Default of this project; no JCO flow diagram was checked |

## How the fonts were chosen

About 80 Google Fonts families were drawn with the same words as samples from the journal pages and scored on overlap with the original
letters and on relative width; the closest were then compared by eye.

- NEJM title (Quadraat): Newsreader. Piazzolla scored higher but is visibly darker.
- NEJM text (Scala Sans): Cabin. Rosario scored higher but its default figures are old style, which makes numbers in tables uneven.
- JAMA (Guardian TextSans): Asap, the highest score and the same width.
- Lancet: the same family as the website, no matching needed.
- JCO: Arimo, which has the widths of Arial and Helvetica.

Survival axes keep percent labels in all themes so that curves can be compared between decks; NEJM and The Lancet print the numbers without the
sign, and JAMA and JCO print probabilities.

These are look-alike styles for teaching slides. They contain no journal logo, masthead or licensed font, and no journal has reviewed or
endorsed them.
