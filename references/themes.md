# Themes

`bash scripts/render.sh --theme nejm` or `T2S_THEME=nejm`. List all with `node scripts/themes.js`. Definitions: `scripts/themes.js`.
Add `--font "Name"` to use another typeface in any theme, or `--office-fonts` to use fonts that ship with Microsoft Office instead of Google Fonts.

| Theme | Experimental / key finding | Control | Title font | Text and chart font |
|---|---|---|---|---|
| `mono` (default) | `006F78` teal | white, gray `999999` | Arial | Arial |
| `bw` | `111111` | white, gray `999999` | Arial | Arial |
| `nejm` | `0072B5` | `BC3C29` | Newsreader | Cabin |
| `jama` | `B24745` | `374E55` | Asap | Asap |
| `lancet` | `00468B` | `ED0000` | Source Sans 3 | Source Sans 3 |
| `jco` | `0077A9` | `AB1E2F` | Roboto | Roboto |

Group colours are values from the NEJM, JAMA and Lancet palettes of [ggsci](https://nanx.me/ggsci/) (Nan Xiao), read from `R/palettes.R`, commit 37b74f8. JCO colours were measured.
The other colours were sampled from the references below.

## Reference for each element

Figure style varies between articles, so a theme is a typical look, not a specification.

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

Sources
- A: Spigel DR, et al. PACIFIC, five-year outcomes. J Clin Oncol 2022. https://ascopubs.org/doi/10.1200/JCO.21.01308
- B: Ng TL, et al. REaCT-Hold BMA. J Clin Oncol 2026. https://ascopubs.org/doi/10.1200/JCO-26-00204

| Element | Rule in the theme | Reference |
|---|---|---|
| Type | Roboto | Measured: website text in A and B. The typeface inside figures was not identified |
| Table | Bold heads without fill, heavy black rule below, body `E3E0E1`, thin rule `211E1F` under every row | Measured: A, Table 1 |
| Flow diagram | Boxes `D3DFED`, no outline, square corners, black connectors | Measured: A, Figure 1; B, Figure 1 is similar (`D7DFEC`) |
| Group colours | Blue `0077A9` and dark red `AB1E2F` | Measured: A, Figures 2 and 4. B uses blue for the standard group |
| Survival curve | Proportion from 0 to 1.0 in steps of 0.2, dashed landmark line, numbers at risk in the colour of the curve | Seen: A, Figures 2 and 4; B, Figure 2 (numbers at risk in black) |
| Result panel | Black rules above and below, no fill | Seen: small result tables in A, Figures 2 and 4; B, Figure 2 |
| Forest plot | Blue circles and capped intervals, solid line at 1, alternate gray rows, arrows with "better" below | Seen: A, Figure 3. Darker rows are `D0D2D1`, not `B9B9B9`, so that the markers stay visible |

The measured colours replace the ggsci JCO palette (`0073C2`, `EFC000`, `868686`, `CD534C`), whose second colour, yellow, is hard to read on white.
Bars, adverse-event plots, dose calendars and conclusions have no JCO reference; they only take the font and colours.
In A the circles differ in size between subgroups; here only the overall estimate is larger. Censoring ticks are not drawn in any theme.

## How the fonts were chosen

About 80 Google Fonts families were drawn with the same words as samples from the journal pages and scored on overlap with the original
letters and on relative width; the closest were then compared by eye.

- NEJM title (Quadraat): Newsreader. Piazzolla scored higher but is visibly darker.
- NEJM text (Scala Sans): Cabin. Rosario scored higher but its default figures are old style, which makes numbers in tables uneven.
- JAMA (Guardian TextSans): Asap, the highest score and the same width.
- Lancet: the same family as the website, no matching needed.
- JCO: Roboto, the font of the journal's website.

Survival axes keep percent labels except in `jco`, which shows proportions. NEJM and The Lancet print the numbers without the sign, and JAMA
prints probabilities; these were left as percentages.

These are look-alike styles for teaching slides. They contain no journal logo, masthead or licensed font, and no journal has reviewed or
endorsed them.
