# Arul Malar
Static app: Vishnu Sahasranama, Lalitha Sahasranama, Thiruthondathogai, with A-/A/A+ font size control.

## Deploy on GitHub Pages
1. Create a repo and upload `index.html` (and this README, `versions/`).
2. Settings > Pages > Deploy from branch > main / root.
3. Open https://<username>.github.io/<repo>/

## Add more verses
Edit the `TEXTS` array in `index.html` and append strings to a text's `verses` list.
Use `null` for a verse not yet added.

## Offline use (PWA)
Open the site once online, then "Add to Home Screen". It then works offline.
When you change any page, bump `CACHE` in `sw.js` (e.g. arul-malar-v11) so phones refresh.

## Gayatri (part by part)
Verses live in `gayatri-src/partN.txt` (`# heading` or `n|label|line1|line2`).
Parts 1-6 cover all 704 verses. To add more, add the next part file, then run `python3 gayatri-src/build.py` to regenerate `gayatri.html`.
