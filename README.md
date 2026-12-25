# LAB PRACTICAL - Introduction to Web Technologies
**Aalamreet Singh Bachhal**, Chitkara University (B.E. CSE, AI & Future Technologies)

Interactive developer-lab website for Labs 1-30 (8 experiment groups). HTML, CSS and vanilla JavaScript. Bootstrap 5.3.8 (CDN, with SRI) is used only inside Module 08. No build step, no Node.js, no backend.

## Structure
```
index.html  favicon.svg  README.md
css/main.css                      styles + animations
js/main.js                        modules, demos, command palette, progress, nav
data/sample-response.json         target of the real GET request (Lab 1-2), 215 bytes
practicals/lab-11-12/             REAL external.css, cascade.html (internal <style> + inline style), report.js
assets/profile.jpg  assets/blog-hero.svg
docs/QA-REPORT.md  docs/screenshots/  docs/qa/   test evidence (optional, not needed to run the site)
```
All paths are relative; tested under a sub-path (`/lab-practical-repo/`).

## Deploy to GitHub Pages
1. Create a repository and upload the contents of this folder (index.html in the repo root).
2. Settings > Pages > Build and deployment > Deploy from a branch.
3. Branch `main`, folder `/ (root)`, Save.
4. Wait for the deployment (Actions tab), then open `https://USERNAME.github.io/REPOSITORY/`.
Errors: 404 = index.html not in root / wrong branch or folder. Missing CSS/JS = wrong path or letter case. Blank page = check the browser Console.
Opening `index.html` directly (file://) works for most of the site, but browsers block `fetch()` there, so the Lab 1-2 and Lab 11-12 code viewers need GitHub Pages or a local server (VS Code Live Server).

## Syllabus coverage matrix
| Labs | Requirement | Where it is demonstrated |
|---|---|---|
| 1-2 | Client-server, HTTP request/response, GET/POST, headers, status codes, DevTools | Workspace > Experiment 01: animated stepper tied to a real `fetch()` of `data/sample-response.json` (method, URL, status, headers, measured size, parsed JSON, 404 case, error handling); POST is labelled a simulation; DevTools steps in Procedure |
| 3-6 | Blog: header, paragraphs, ol/ul, image, internal + external links, header/main/footer | Experiment 02: `blog.html` source beside live preview; local SVG image with alt text |
| 7-10 | Form (text, email, radio, checkbox, select, textarea), table (border, spacing, padding, alignment), favicon, meta/SEO | Experiment 03: `contact.html` (head has title, description, viewport, robots, favicon). Frontend demo only, nothing is stored |
| 11-12 | Element/class/ID selectors, external + internal + inline CSS, precedence, specificity | Experiment 04: real `external.css` via `<link>`, real `<style>`, real inline attribute; checkboxes enable/disable them; the browser decides, the page reports the computed colour and winning rule |
| 13-16 | Text, fonts, background, border, padding, margin, box model, px/em/rem/% | Experiment 05: sliders, measured content/padding/border/margin, box-sizing switch |
| 17-20 | Flexbox nav, justify-content, align-items, media queries, min/max-width, viewport | Experiment 06: Desktop/Tablet/Mobile preview, direction/justify/align/wrap controls, working burger menu with aria-expanded |
| 21-26 | :hover, :active, ::before, ::after, fade, transform, keyframes, transitions | Experiment 07: CSS-only playground with source; reduced-motion safe |
| 27-30 | Bootstrap grid + utilities, GitHub Pages deployment | Experiment 08: live Bootstrap 5.3.8 grid with class table; 8-step deployment checklist, git commands, common errors |
Every experiment has: Aim and tools, Theory, Procedure, Code and output, Observations and result (tabs).

## Progress tracking
Progress is automatic: opening an experiment marks it Practising; viewing all five of its sections marks it Completed. A thin bar under the header shows overall progress. The status button can still be used to change it by hand, and "Reset progress" (Progress section) clears it. Saved in this browser only.

## QA
See `docs/QA-REPORT.md` for what was tested in a real browser, bugs found/fixed, and what could not be tested.
