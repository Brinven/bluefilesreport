# Blue Files Report Website - Handoff Document

## Project Overview

Website for **Blue Files Report** by Chris Bounds — a 490-page book documenting 22 years of research into convergent UFO power and propulsion systems. The site provides both a downloadable PDF and an online chapter-by-chapter reading experience.

**Live Site:** https://bluefilesreport.com
**Repository:** https://github.com/Brinven/bluefilesreport
**Hosting:** Cloudflare Pages (auto-deploys from main branch)

---

## Current State

### What's Working
- Landing page (`index.html`) — declassified dossier aesthetic
- Chapter reader (`read.html`) — sidebar navigation, loads chapter HTML via JS fetch
- About page (`about.html`) — research methodology, patent mention
- Contact page (`contact.html`) — placeholder
- Chapter content in `chapters/` folder:
  - `introduction.html` — fully formatted
  - `file-01.html` — Blue File One (Vimanas) fully formatted
  - `file-02.html` through `file-24.html` and `conclusion.html` — placeholder text pointing to PDF

### What's Missing
- **Images** — extracted from PDF but not placed in chapters (221 images, 90MB from first 150 pages)
- **PDF viewer** — users currently must download PDF to see images/full formatting
- **Remaining PDF content** — only first 150 pages were processed; full book is 490 pages

---

## Immediate Task: Add PDF.js Viewer

Create an embedded PDF viewer page so users can read the full document with images inline, without downloading.

### Requirements
1. Create `view-pdf.html` with PDF.js embedded viewer
2. Host PDF.js from CDN (https://cdnjs.cloudflare.com/ajax/libs/pdf.js/)
3. The PDF file will be `Blue_Files_Report.pdf` in root (user will upload separately, ~50MB)
4. Add navigation option on landing page: "Read Online (Text)" vs "Read Online (PDF with Images)"
5. Mobile responsive

### PDF.js CDN Links
```
https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.0.379/pdf.min.mjs
https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.0.379/pdf.worker.min.mjs
```

---

## Site Structure

```
bluefilesreport/
├── index.html              # Landing page
├── read.html               # Chapter-based text reader
├── view-pdf.html           # [TO CREATE] PDF.js embedded viewer
├── about.html              # About the research
├── contact.html            # Contact placeholder
├── Blue_Files_Report.pdf   # [USER UPLOADS] Full 490-page PDF (~50MB)
├── chapters/
│   ├── introduction.html
│   ├── file-01.html        # Vimanas (complete)
│   ├── file-02.html        # Placeholder
│   ├── ...
│   ├── file-24.html        # Placeholder
│   └── conclusion.html     # Placeholder
└── images/                 # [FUTURE] Extracted images for chapters
```

---

## Design System

### CSS Variables (used across all pages)
```css
:root {
  --paper: #eef2f7;
  --ink: #1f2a44;
  --muted: #6e7d99;
  --stamp: #c23b2a;
  --accent: #2b6cb0;
  --grid: rgba(20,60,120,.06);
}
```

### Aesthetic
- "Declassified dossier" theme
- Blue-gray color scheme
- Folder with binder clip, 3-hole punch margin
- Typewriter font for labels (`Courier New`)
- Serif font for body text (`Georgia`)

---

## Background Context

### The Research
Chris Bounds spent 22 years investigating UFO technical data from various sources. His key methodology: **literal interpretation** — reading technical descriptions exactly as written rather than mapping to existing physics frameworks.

### The Patent Connection
Bounds has filed a provisional patent for a **Large-Format Polycrystalline Silicon Carbide Gammavoltaic Transistor with Heavy-Metal Lattice Doping** — translating fragmented UFO technical descriptions (particularly from the 1980s "UFO Contact from Reticulum" books) into modern materials science specifications.

### Key Concept: Convergence
The book demonstrates how independent sources, separated by decades and geography, describe nearly identical propulsion/power systems using different terminology. When read literally and assembled, they form coherent technical specifications.

---

## Technical Notes

### Cloudflare Pages Deployment
- Auto-deploys on push to `main` branch
- No build step required (static HTML)
- Custom domain configured: bluefilesreport.com

### Large PDF Hosting
The full PDF is ~50MB. Options:
1. Include in repo if under Cloudflare's 25MB file limit (may need compression)
2. Host on Cloudflare R2 and link to it
3. Split into smaller section PDFs

### Chapter Content Loading
`read.html` uses JavaScript `fetch()` to load chapter HTML files dynamically. The sidebar navigation updates URL hash for bookmarkability.

---

## Owner Information

- **Author:** Chris Bounds (Houston, TX)
- **Site Developer:** Michael (Anotos) — friend since 7th grade, class of 1986
- **Domain:** bluefilesreport.com (registered via GoDaddy, DNS on Cloudflare)

---

## Next Steps After PDF Viewer

1. Upload full PDF to repo (or R2 if too large)
2. Optionally convert remaining chapters (files 2-24, conclusion) to HTML from PDF text
3. Optionally place extracted images in chapter HTML files
4. Update contact page with Chris's preferred contact method
5. Add analytics tracking if desired (Cloudflare has built-in)

---

## Commands Reference

```bash
# Clone the repo
git clone https://github.com/Brinven/bluefilesreport.git
cd bluefilesreport

# After making changes
git add .
git commit -m "Description of changes"
git push origin main
# Cloudflare auto-deploys within ~1 minute
```

---

## Webmaster log

Entries below record work done after the original handoff. Dates are America/Chicago.

### 2026-12-03

- **PR #1** (https://github.com/Brinven/bluefilesreport/pull/1): test PR to confirm Cloudflare Pages PR previews work (about.html heading tweak). Previews confirmed. Closed unmerged; branch `webmaster/about-text-tweak` deleted.
- **PR #2** (https://github.com/Brinven/bluefilesreport/pull/2): fixed broken PDF links — `read.html` chapter-fetch fallback and `chapters/conclusion.html` now point at the live R2 file; the dead `BlueFiles-Draft.pdf` sample link in `chapters/file-22.html` was escaped so it is no longer a live href. Shipped; merge commit `d68a6a4`; production deploy verified on bluefilesreport.com.
- **Workflow:** All site changes go on a branch and PR with a Cloudflare Pages preview. The captain approves merges. Chris's update requests arrive by email via a routine; replies are drafted for the captain and are never sent to Chris directly.
- **Current state:** The site serves exactly one PDF: https://files.bluefilesreport.com/Blue_Files_Report.pdf?v=20260502 (497 pages, 15,011,834 bytes).
- **Pending:** Chris's staged PDFs (Appendix A, two versions of Appendix B, the Drive Field Paper, and four research papers: Hulse, Takahashi ×2, McCluney) are waiting on his answers — whether the appendices are separate downloads or part of the book, which Appendix B version to use, and whether the papers may be hosted. No web work has been started on them.

### 2026-12-13

- **PR #4** (https://github.com/Brinven/bluefilesreport/pull/4): folder-tab homepage and new pages. Added Appendix A (`appendix-a.html`), Appendix B (`appendix-b.html`) and Science Papers (`science-papers.html`, formerly the Drive Field Paper page), with a photo-realistic CC0 wood desk background (Poly Haven). Tabs were labeled Appendix A, Appendix B, Science Papers and carried Chris's descriptions. The Hulse citation was set to *Infinite Energy* Vol 21, Issue 125, 2016, and chapters 10, 11 and 22 link to Science Papers. The three PDFs (Appendix A, Appendix B, Drive Field Paper) were uploaded to the R2 bucket `bluefiles-assets` on Dec 4 as new objects, with the captain's approval, and are served from `files.bluefilesreport.com`. Merged with the captain's approval; merge commit `7480585`.
- **PR #5** (https://github.com/Brinven/bluefilesreport/pull/5): interactive desk homepage. The homepage, appendix and Science Papers pages share one desk layout (`desk.css`, `desk.js`) with all 19 desk items from Chris. The desk stays scattered at every window size, and phones get a compact scattered collage. The report folder is shorter, with the stats, Scope, Notes and footer behind a "More details" fly-out. Vertical folder tabs sit on the right edge, top to bottom: Report, Science Papers, Appendix A, Appendix B. Clicking a tab swaps the paper in place and updates the hash, and the tabs stay real links for direct visitors and search engines.
- **Open items for when Chris follows up:** the short description of the Drive Field Paper (currently a placeholder line); an original-source link for the McCluney thesis; matching the Science Papers page title to the "Science Papers" capitalization used on the tab and heading; and whether the sitemap.xml additions for the new pages should stay.

---

## Credits

- Desk background photograph: [Wood Table](https://polyhaven.com/a/wood_table) by Dimitrios Savva, from [Poly Haven](https://polyhaven.com/). Licensed [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) (confirmed on [Poly Haven's license page](https://polyhaven.com/license)). Used as `images/desk-wood.webp`.
- Desk items on the homepage (`images/desk/`): images supplied by Chris Bounds by email on Dec 4, 2026, who says they are public use. Provenance of each image has not been independently verified. Notable source clues in the filenames, none of them independently confirmed: the UFOLOGY cover is a 214×339 Amazon thumbnail (`_AC_UF350,350_QL50_`); the triangle-craft blueprint is a Redbubble-style product preview (`flat,750x,075,f-pad,750x1000,f8f8f8`); the reactor cutaway is figure 1 from Vujić et al., “Small modular reactors: simpler, safer, cheaper?”, *Energy* 45 (2012), an Elsevier/ScienceDirect article (PII S036054421200093X).
