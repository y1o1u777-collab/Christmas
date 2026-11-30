# The Story of the Christmas Tree in My Life

A complete static, mobile-first interactive Christmas story for GitHub Pages.
It uses the four supplied dog illustrations (green-screen removed and saved as transparent PNGs), CSS 3D-style Christmas scenery, a canvas star field and custom luminous particle-tree overlay, GSAP scene transitions, and two gentle endings.

## Files

- `index.html` — all scenes and accessible controls
- `style.css` — complete visual design and responsive layouts
- `main.js` — star field, particle tree, scene navigation, transitions, and interactions
- `story-config.js` — all story text that you can edit
- `assets/dogs/dog-1.png` through `dog-4.png` — transparent dog illustrations

## Edit the messages

Open `story-config.js` and change the `title` and `message` fields for each story. The page displays those values as read-only text. The two ending messages and the final question are in the same file. Do not remove commas or quotation marks.

## Publish to your existing GitHub repository

Your repository uses files at its root, so this project deliberately keeps the code files at the root too. Do not upload the outer `christmas-story-rebuilt` folder itself; upload the files inside it.

1. Open `https://github.com/y1o1u777-collab/Christmas`.
2. Replace these root files: `index.html`, `style.css`, `main.js`, `story-config.js`, and `README.md`.
3. Open the existing `assets/dogs` folder and replace `dog-1.png`, `dog-2.png`, `dog-3.png`, and `dog-4.png` with the files from this package.
4. Commit the changes.
5. In Settings → Pages, make sure the source is `main` and `/ (root)`.
6. After deployment, open the Pages URL and refresh once. If the old page remains cached, do a hard refresh or reopen it in a private tab.

If GitHub's mobile page will not upload a folder, upload each of the four PNG files while you are inside `assets/dogs`. The folder already exists in the repository. If it does not show up, create a new file named `assets/dogs/.gitkeep` first, commit it, then upload the PNGs into that folder.

## Dependencies

- GSAP 3.12.5 from jsDelivr CDN (the site still renders and buttons still work if the CDN is unavailable; advanced motion is skipped).
- Google Fonts (DM Sans, Playfair Display, Kanit), with system fallbacks.
- No backend, login, API key, or build step.

## Test checklist

- Start the story → dog/tree scene → Begin.
- Navigate Story 1–4 with Next and Back.
- Continue to The Final Star; use Back to return to Story 4.
- Test both endings and restart.
- Test portrait mobile layout and `prefers-reduced-motion`.

All local paths are relative to the repository root, which works with GitHub Pages project sites.
