# KS-903 GeoFinder World

Browser-based image/video location clue analyzer.

## Features in this version
- Image upload and local preview (JPG, PNG, WEBP and browser-supported image formats)
- Video upload and frame capture
- EXIF GPS and original capture date extraction (when present)
- OCR with Tesseract.js (English/Japanese)
- Place-name/address search via OpenStreetMap Nominatim
- Candidate map with Leaflet + OpenStreetMap
- Links to Google Maps/Street View and Mapillary for manual visual verification
- Image processing runs in the browser; the uploaded image is not sent to this project's server

## Run
Open `index.html` through a local web server (not file://), or deploy this repository with Cloudflare Pages using the repository root as the output directory. No build command is required.

## Important limitations
This is a working first release for extracting location clues. It does **not** yet perform global visual place recognition or automatically match an uploaded image against Google's Street View imagery. Google Street View is opened through Google Maps for manual verification. Do not scrape, bulk-download, or build an independent image database from Google imagery.

Nominatim is a community service with a usage policy and rate limits. Use it responsibly; for larger public traffic, use a dedicated geocoding provider or self-hosted data. External CDN libraries, OCR language data, and map tiles require an internet connection.

## Privacy
Files are processed in the user's browser. The text typed into place search is sent to the Nominatim service. The browser may also request external CDN scripts, language data and map tiles.
