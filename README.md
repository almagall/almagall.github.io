# AM Data Solutions website

Live at **https://www.amdatasolutions.com/**. Built with MkDocs, using page layouts written for this site. The site is dark only.

## How it publishes
Every push to `main` builds the site and publishes it through GitHub Actions (`.github/workflows/deploy.yml`). Check progress under the repository's **Actions** tab; a green tick means it is live, usually within two minutes.

## Where things live
| What | File |
|---|---|
| Homepage | `overrides/home.html` |
| Work page, including client reviews | `overrides/work.html` |
| Services page, including common questions | `overrides/services.html` |
| About page | `overrides/about.html` |
| Case study copy | `docs/portfolio/projects/*.md` (all of it is in the settings block at the top) |
| Case study layout | `overrides/case-study.html` |
| Case study tiles shown on Home and Work | `overrides/macros.html` |
| Header, footer, closing call to action | `overrides/layout.html` |
| Homepage forecast chart | `overrides/forecast-chart.html` and `docs/javascripts/site.js` |
| Colors, fonts, spacing, scroll animations | `docs/stylesheets/site.css` |
| Booking link, footer links | `mkdocs.yml` |
| Page titles and search descriptions | the top of each file in `docs/` |
| Link-preview images (1200 x 630) | `docs/assets/social/` |

## Add a case study
Copy a file in `docs/portfolio/projects/`, edit it, then add it to the `nav:` list in `mkdocs.yml` and a tile for it in `overrides/macros.html`.

## Preview on your computer
    pip install -r requirements.txt
    mkdocs serve
Then open http://localhost:8000. Docker users can run `./start_server.sh`.

The font is Instrument Sans, served from this site under the SIL Open Font License (`docs/assets/fonts/OFL.txt`).
