# The Virtual Lab — interactive explainer

A single self-contained HTML page. No build step, no dependencies, no server-side code.

**Live:** https://ryantwright.github.io/virtual-lab-explainer/

## Publishing it

Drop `index.html` anywhere that serves static files:

- **GitHub Pages** — commit to a repo, enable Pages on the branch root, done.
- **Netlify / Cloudflare Pages / Vercel** — drag the folder onto the dashboard.
- **A UVA web server** — copy the file to the web root. Rename it if it needs a different entry point.
- **Offline / a USB stick for a talk** — double-click the file. It works, though the web fonts fall back to Arial and Georgia without a network connection.

## Editing it

Everything lives in one file, in this order: design tokens in `:root`, then styles, then the page markup, then one `<script>` block with three independent modules.

- **Colors and type** — the `:root` block at the top. Ink is UVA Blue `#232D4B`, the single accent is UVA Orange `#E57200`.
- **Meeting dialogue** — the `P` array in the meeting simulator module. Each entry has an agenda, an opening turn, rounds, a closing turn, and the five parallel variants.
- **Round-by-round numbers** — the `D` array in the design loop module.
- **Domain classifier** — the `DOM` array in the builder module. Each entry is a regex, a team, a tool list, a validation step, and the constraint the agents would miss. Add a domain by adding an entry.
- **Attribution line** — the footer.

## Notes

The agent dialogue in the simulator is a condensed reconstruction written for this page, not a transcript. Real meetings ran three rounds and produced far more text. The published transcripts are in the repo.

Research: Swanson, K., Wu, W., Bulaong, N.L. et al. The Virtual Lab of AI agents designs new SARS-CoV-2 nanobodies. *Nature* (2025). https://doi.org/10.1038/s41586-025-09442-9

Code: https://github.com/zou-group/virtual-lab

## Rights

See [CONTENT.md](CONTENT.md). The code is MIT. The prose and design are CC BY 4.0, by Ryan Wright. The underlying research belongs to the Zou group.
