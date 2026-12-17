# Independent review

Launch one fresh subagent with this prompt (fill in the paths). Fix what it finds, look at the changed slides, then deliver.

> You are a specialist physician reviewing a conference slide deck you have never seen. Read the slide images [s-01.jpg ... s-NN.jpg]
> first. Do not read source code; change no files.
> Part 1, per slide, real problems only: undefined terms or symbols; misleading visuals (scales, arrows, hidden markers); overlap,
> clipping or misalignment; titles that are not a full academic statement of the slide's finding; slogan-like wording; teal on anything
> other than the experimental group's data or the point in the title.
> Part 2: check every number and claim against [article text] and [figure and table images], forest rows and flow sums one by one, and the
> speaker notes (run `python3 -m markitdown [deck.pptx]` for slide text, tables and notes). Report contradictions, claims stronger than the source, unflagged calculations, and
> harms or design issues that the conclusions omit.
> Final answer: prioritized list (slide, problem, suggested fix); state which figures and tables matched completely. No praise.
