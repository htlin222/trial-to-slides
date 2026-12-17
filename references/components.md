# Components and primitives

Canvas 680 x 382.5 units. Safe area: x 26 to 654, y 52 to 356 (title above, citation below). Minimum text size 8.5.
Start every build.js as in `assets/example/build.js`. `init({file,title,citation,groups:[experimental,control]})` comes first.

| Call | Use for | Data |
|---|---|---|
| `cover({title,lines,notes})` | first slide | `\n` in title breaks the line |
| `slide({id,title,ref,source,notes})` | every other slide; `id` names the PNG | `ref` = where the data are in the paper, such as `'Table 1'` or `['Figure 2A','Table S4']`; `source` = abbreviations and remarks. Both are added to the citation |
| `newSection('Backup')` | before backup slides | |
| `km({curves,max,step,y,x,landmark:{t,v:[a,b],below},median,risk:[[..],[..]],hr:{label,value,ci,p},blocks:[[head,[lines]]],note:[..],labelAt,labelBelow,inset})` | survival curves | `curves` from `digitize_km.py`; at most 3 blocks of 2 lines |
| `forest({countLabel,rows,ticks,scale,effectLabel,effectSub,lowerFavorsA,decimals,note})` | subgroups | rows `[group,level,aText,bText,est,lo,hi]`, overall first; `scale:'linear'` for differences; up to 16 rows |
| `dumbbell({n:[a,b],rows,key,ticks,max,note})` | adverse events | rows `[label,sub,countA,countB]`; percentages and differences are calculated from counts |
| `bars({y,groups:[{label,a:[v,lo,hi],b:[..],sub:[..],muted}],note})` | response rates with 95% CI | 1 to 4 groups |
| `twoColumns({title,items,key},{..})` | supporting findings and limitations | 4 items each, `key` = teal |
| `conclusions([[heading,[lines]]])` | last main slide | 3 bands, about 85 characters a line |
| `legend(x,y,[nA,nB])` | colour key for hand-built charts | |

Every table and chart (`table`, `km`, `forest`, `dumbbell`, `bars`) also takes its own `ref`; references on one slide are combined in the footer.
`save()` warns about any slide whose table or chart has no reference.

Set `lowerFavorsA:false` when a lower value is worse for the experimental group (for example, odds ratio for response).
If both curves stay above 75%, pass `inset:{from:75}` to `km`: it keeps the 0 to 100% axis and adds a labelled enlarged copy in the empty
space. `landmark.below:true` and `labelBelow:true` put the control labels under its curve. Never truncate the main axis.

Primitives for design, regimen, flow, baseline and statistics slides: `rect`, `track` (gray band), `line` (horizontal or vertical
only, `arrow:true`), `dot`, `card` (`teal:true` = filled key card), `text`, `table` (native). Colours: ink, gray, mid, track, white, teal (= key colour of the theme).
For the control group in hand-built charts use `ctlFill` with `ctlEdge` (bars, dots), `ctl` (lines) and `ctlText`, never white or gray, so that themes apply. The older names `ctrlFill`, `ctrlLine`, `ctrl` and `ctrlText` also work.
Break lines explicitly; text wider than its box wraps in PowerPoint and overflows in the PNG. In the mono theme the PNG uses Inter, which is wider than Arial in
the deck, so check both.

The example shows these layouts, ready to copy: rationale (mechanism chain plus evidence table), design schema, eligibility tables,
day-by-day dose calendar, end points in test order, statistics with timeline, patient flow, baseline table with paired bars,
special-interest events, discontinuation reasons.
