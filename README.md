# Seabird — The World After SEE

Interactive career-counselling presentation. No build step, no internet needed.

## Run
Double-click `index.html` (Chrome or Edge recommended). Or from this folder run `python -m http.server 8000` and open http://localhost:8000.

## Structure
- `index.html` — page structure (chapters, sections, presenter-notes panel).
- `css/style.css` — all styling and design tokens (`:root` colours, fonts).
- `js/data.js` — all career content (text, durations, fees). Edit here.
- `js/assets.js` — image/video map. Keys (3, 4, 5…) are used by data.js.
- `js/main.js` — animations, explorer, reel, keyboard and fullscreen controls.
- `js/vendor/` — local copies of GSAP, ScrollTrigger, ScrollToPlugin (3.12.5).
- `assets/images`, `assets/video`, `assets/fonts` — media and fonts.
- `assets/seabird-image/` — photos for the Career Explorer "Seabird photos" pop-up, one subfolder per stream: `biology/`, `physical-science/`, `management/`, `humanities/`.

## Common edits
- **Change a photo:** replace the file in `assets/images/` keeping its name. If the extension changes, update its path in `js/assets.js`.
- **Edit a career:** find it in `D` in `js/data.js`; use `|` between list items.
- **Add a career:** add a `K(...)` line to a stream in `D`.
- **Brand colours:** `:root` at the top of `css/style.css`.

## Seabird photos gallery
Each stream in the Career Explorer has a **Seabird photos** button (bottom-left) that opens a full-screen photo pop-up for the selected stream.

1. **Add the photo files** to the matching folder:
   - `+2 Biology` → `assets/seabird-image/biology/`
   - `+2 Physical Science` → `assets/seabird-image/physical-science/`
   - `+2 Management` → `assets/seabird-image/management/`
   - `Humanities, Social Sciences & Law` → `assets/seabird-image/humanities/`
   `.jpg`, `.png` and `.webp` all work. Keep the file name lowercase with no spaces (e.g. `lab-1.jpg`).
2. **Add one entry per photo** to `GALLERY` in `js/data.js`, under the stream key (`bio`, `phy`, `mgt` or `oth`):
   ```js
   bio: [
     { file: "assets/seabird-image/biology/lab-1.jpg",
       title: "Biology lab",
       desc: "Short one or two sentence description." }
   ],
   ```
   Photo paths and captions live only in `GALLERY`; nothing is hard-coded in `main.js` or `index.html`.
3. **Edit captions** by changing `title` and `desc` for that entry. The order in the array is the order shown; the pop-up opens on the first photo and shows a `2 / 5` style counter.
4. **Empty stream:** if a stream's array has no entries, its button is disabled and shows "No photos added yet".
5. **Missing image:** if a path points to a file that does not exist, a clean "Photo coming soon" placeholder appears instead of a broken icon.

In the pop-up: use the on-screen arrows or swipe on touch screens, <kbd>←</kbd> / <kbd>→</kbd> to change photo, <kbd>Esc</kbd> or a click outside the photo to close. The page does not scroll or change slides while the pop-up is open. It works in presentation mode (<kbd>P</kbd>) and fullscreen (<kbd>F</kbd>).

## Presenting
Space / ↓ next · ↑ back · on-screen Prev / Next buttons also move between slides · ← → step careers in the explorer · 1–4 switch stream · P presentation mode · F toggles fullscreen · R presenter notes (figures to verify) · Esc exit.
