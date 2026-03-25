# WhipFinder

WhipFinder is a car showroom and search UI built on HTML/CSS/JS (jQuery + Bootstrap). It showcases latest and featured cars with filtering and navigation features.

## Project structure

- `index.html` - main web page.
- `assets/css/` - stylesheets (Bootstrap + theme + responsive).
- `assets/js/` - scripts, including `custom.js` for filters/scroll behavior.
- `assets/images/` - image assets (featured cars, new cars, brand logos).
- `readme.txt` - this file.

## Features

- Cascading Make → Model dropdowns.
- Featured vehicles search by:
  - Year
  - Make
  - Model
  - Body style
  - Condition
  - Price range
- Smooth scroll to results and target card.
- No-results user alert.
- "New cars" section `view details` button scrolls to correct featured car card.
- Dynamic model list and filtering logic in `assets/js/custom.js`.

## Run locally

1. Clone repository:
   ```bash
   git clone <repo-url>
   cd carvilla-v1.0
   ```
2. Start local server (Python example):
   ```bash
   python -m http.server 8000
   ```
3. Open browser at `http://localhost:8000`.

## Local development notes

- Add new featured car by copying existing `.single-featured-cars` markup in `index.html`.
- Update `assets/js/custom.js` maps:
  - `modelsByMake`
  - `lookUpBodyStyle(modelKey)`
  - `lookUpCondition(modelKey)`
- Symbol conversions: model keys are normalized (lowercase with spaces replaced by hyphens) for filtering.

## Git workflow

1. `git add .`
2. `git commit -m "feat: add/modify car filters and featured cards"`
3. `git push origin main`

## Tips

- Maintain consistent model naming. Use normalized keys across the dropdown and look-up functions.
- Keep image assets referenced by correct path under `assets/images/featured-cars`.
- For new features, add tests by manually verifying the filter UI and no-results behavior.
