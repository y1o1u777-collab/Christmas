# The Story of the Christmas Tree in My Life

A static, mobile-friendly interactive story built for GitHub Pages. It uses GSAP from a CDN, CSS scene art, and the four supplied dog drawings.

## Edit the story
Open `js/story-config.js` and replace the titles and `message` values for each of the five stories. The ending copy is also there. The website reads the configuration at startup.

## Dog images
The four supplied illustrations are in `assets/dogs/`. They were copied and lightly processed to remove the near-white background; edges and white fur may not be perfect. Replace them with transparent PNGs if you have better exports, keeping the same filenames.

## Publish on GitHub Pages
1. Upload the contents of this folder to a repository (not the folder wrapper).
2. In repository Settings → Pages, choose Deploy from a branch.
3. Select `main` and `/ (root)` and save.
4. Open the published URL after the deployment finishes.

All paths are relative. No backend or credentials are required. GSAP and Google Fonts are loaded from CDNs; if unavailable, basic animations and fallback fonts still work.

## Test
- Start Story from the opening screen.
- Begin at the dog/tree scene.
- Test Back and Next across stories, and both ending choices.
- Reload and test at a narrow mobile viewport.
- Disable motion at OS/browser level to check reduced-motion behavior.
