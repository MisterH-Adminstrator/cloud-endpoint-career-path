# Cloud & Endpoint Administrator Career Path

A public, static GitHub Pages learning tracker for AZ-900, MD-102, SC-300 and AZ-104. No React build tools, servers, API keys, or Replit access required.

## Files to upload

- `index.html` — site entry point
- `styles.css` — responsive design
- `curriculum.js` — all 20 weeks and 140 lessons
- `app.js` — checklists, date selection, links, scores, CSV export
- `.nojekyll` — tells GitHub Pages to serve the static files directly

## Publish on GitHub Pages

1. Sign in to GitHub using a personal account, if appropriate.
2. Create a **public** repository, for example `cloud-endpoint-career-path`.
3. Upload the five files listed above to the **root** of the repository (not a subfolder). You can use **Add file > Upload files** and commit the changes.
4. Open **Settings > Pages** in the repository.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then **Save**.
7. Wait for GitHub Pages to finish publishing. The site address appears in the Pages settings.
8. Open the published site in a normal browser and test the links, checkboxes, start date, scores, and CSV export.

## How it works

- Every learner selects a start date. All 140 lesson dates recalculate.
- Checkboxes, start date and weekly scores are saved in the current browser's `localStorage` under `cloud-endpoint-github-v1`.
- There is no account sign-in or cloud sync. Other devices/browsers will have separate progress.
- **Export progress CSV** downloads a backup of all lessons, dates, statuses and links. It is not an import feature.
- Study and lab links open new tabs. Many topics point to an official course or weekly learning path rather than a unique module; videos use targeted YouTube search links. Curate individual resources further before claiming every daily link is an exact chapter.
- Some Microsoft labs require a test tenant, specific licensing or Azure resources that may cost money. Never use employer production systems.

## Local testing

Run `python3 -m http.server 8000` from the folder containing these files, then open `http://localhost:8000`. You can also open `index.html` directly in a browser.

## Privacy

No personal or employer data is included in the source. Progress is saved only in the visitor's browser. GitHub Pages publishes the website publicly; do not add confidential material to the repository.
