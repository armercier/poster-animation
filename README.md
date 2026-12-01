# Poster animation

Live page: https://armercier.github.io/poster-animation/

## Edit the text

1. Open `content.json` on GitHub and click the pencil icon.
2. Change the text between quotation marks. Keep commas and quotation marks in place.
3. Click **Commit changes**, committing to `main`. GitHub Pages updates automatically, usually within a few minutes.

Fields: `eyebrow` (subtitle), `title`, `authors`, `description`, `media` (file path), `media_caption`, and `links`.

To add a link, use `"links": [{"label": "Read paper", "url": "https://example.org/paper"}]`.

## Replace the animation

Open `assets` → **Add file** → **Upload files**, upload a new MP4 or GIF, and commit. Change `media` in `content.json` to its path, for example `assets/new-animation.mp4`. MP4 supports playback controls, looping, and muted inline autoplay; some phone settings require tapping Play. GIFs display automatically. Updating the animation or text does not change the page URL or QR code.

## Source media

The original GIF in Downloads contains 205 frames, 1280 × 896 pixels, and lasts 12.3 seconds. The attached preview from the earlier chat is a single PNG despite its GIF filename. This site uses the full original GIF, converted to H.264 MP4 for faster loading; the original is also available.

## Hosting and QR code

GitHub Pages: deploy from branch `main`, folder `/ (root)`. `poster-animation-qr.svg` is suitable for printing; the PNG is convenient for previews. Both encode the live page URL above. Preserve the white border when placing the QR on a poster.

## Local preview

Run `python3 -m http.server 8000` in this folder, then visit http://localhost:8000. A web server is required to load `content.json`.
