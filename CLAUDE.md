# CLAUDE.md

Guidance for any future session working on this repository. It carries the design
system, the voice rules, and the do-not list from the original brief so they are
not relitigated.

## What this is

A static explainer about the Virtual Lab, a multi-agent research framework
published as Swanson et al., Nature (2025), with code at
github.com/zou-group/virtual-lab. The page has three interactive modules: a
meeting simulator, a design-loop funnel, and a builder that recruits an agent team
from a typed research question.

The audience is working research scientists who are skeptical and deciding whether
to try this framework on their own problem. Not a general audience, not investors.

The simulator pauses at decision gates and asks the reader what to do, folds the
answer into the transcript as a human turn, and drives an outcome card at the end.
One path ends in failure: skip reading the generated code with the critic off, and
the run closes by telling you the rankings were noise. That mechanic is the
pedagogical core of the page. It survives every refactor.

## Architecture

One self-contained `index.html`. Design tokens in `:root`, then styles, then
markup, then one `<script>` block split into three independent IIFEs.

**The deployed page must work from `file://`.** Someone will open it from a USB
stick during a talk. That kills `fetch()` of local JSON and it kills ES modules,
both of which fail on CORS at `file://`. Keep everything in classic `<script>`
tags with data as JS objects, or add a build step that inlines everything into one
`dist/index.html`. If you add a build step, verify by opening the built file with a
`file://` URL in a headless browser and checking for console errors.

## Design system (do not redesign)

The visual system is settled and derived from a brief. Keep it.

- Ink `#232D4B`. Accent `#E57200`, used twice on the whole page. It stays that sparse.
- Agent colors: PI `#463C8C`, scientists `#0D6A52`, critic `#A2431E`.
- Type: Libre Franklin 800 for display and UI, Libre Caslon Text for body prose,
  IBM Plex Mono for data and labels.
- The page grid is a transcript grid: a fixed label column on the left, content on
  the right, collapsing to stacked below 820px. New sections use it.
- Light only. `color-scheme: light` is deliberate.

## Sourcing

Every number traces to a source: the paper or the repo. If you cannot source a
figure, cut it rather than estimate it. Do not label the reconstructed dialogue as
a transcript anywhere. Check the license before vendoring anything from the Zou
group repo, and carry attribution through to the page. See CONTENT.md.

## Voice

Any copy follows these rules. AP style. Short declarative sentences. Active voice.
No em dashes. No hedging. No filler. No marketing language, no "powerful" or
"seamless" or "revolutionize." Sentence case for UI labels. A button says exactly
what happens when it is pressed, and the same word is used for that action
everywhere on the page. State limitations plainly and early.

## Do not

- Add React, Tailwind, or any framework. This is a static page and it stays one.
- Add analytics, a cookie banner, a newsletter capture, or a chat widget.
- Add a second accent color, a gradient, or a dark mode.
- Introduce a dependency that cannot be vendored into the repo.
- Rewrite prose already written unless it is factually wrong. Flag it and ask.
- Present the framework as more capable than the paper supports.
- Force-push to `main`. Not once, not to fix history, not because it is faster.
- Commit a token, an API key, or a `.env` file.
- Turn on anything billable.
- Push a broken build to `main`. Open a branch and a PR for anything past Phase 0,
  and let the workflow run before merging.

## Deploy

GitHub Actions publishes to Pages on push to `main`, using `actions/configure-pages`
and `actions/deploy-pages`. See `.github/workflows/deploy.yml`. Not a `gh-pages`
branch. Pages source is set to "GitHub Actions" (workflow build type).

## Custom domain

If a `virginia.edu` address is requested later, that is a `CNAME` file plus a DNS
record from ITS. Do not add a `CNAME` file speculatively. An unresolvable one takes
the site down.
