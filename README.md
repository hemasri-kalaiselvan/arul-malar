# Arul Malar
Static app: Vishnu Sahasranama, Lalitha Sahasranama, Thiruthondathogai, with A-/A/A+ font size control and search (typed or voice).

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

## Search and voice typing
A magnifier icon in every header opens a search bar. On the home page it searches all texts at once and links to the verse; on a text page it filters that page and highlights matches. The mic button fills the box by voice (Tamil, ta-IN). Voice needs Chrome/Edge or Safari, an internet connection and mic permission; it does not work in an iPhone home-screen app.
Search ignores the small superscript marks, and treats ஸ/ஶ/ஷ like ச and ண/ன like ந, so spoken words still match.

## Versions
`versions/vN/` holds a numbered copy of the pages, app.js, style.css, sw.js and manifest.json for each update (v20 = Kandha Sashti Kavasam added; v19 = Vinayagar Agaval added; v18 = Mahalakshmi Ashtakam added; v17 = Kanakadhara text replaced with Vaidika Vignanam text; v16 = Kanakadhara Stotram added; v15 = Thiruvempavai added; v14 = Thiruppavai added; v13 = search + voice typing; v12 = before it). To revert, copy a version's files back and bump `CACHE` in `sw.js`.
