# DDS Presentation Studio V1

A React + Vite presentation editor for Danlitiny Design Studio.

## Features
- Add, duplicate, delete and reorder slides
- Edit slide copy, typography, alignment and colours
- Apply layout presets
- Automatic local-browser saving
- Export the selected slide as PNG
- Export the full deck as PDF
- Export an editable PowerPoint file (.pptx)

## Requirements
- Node.js and npm
- A modern desktop browser

## Install
```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Important V1 limitations
- Projects are saved in the current browser using localStorage. They are not synced to an account or cloud.
- PDF export uses rendered slide images. PowerPoint export creates editable text and shape elements, but does not guarantee pixel-identical rendering or preserve every font available on the browser.
- Only system fonts are included in the editable PowerPoint output.
- This is a single-user local prototype, not a multi-user hosted product.
