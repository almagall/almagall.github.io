---
title: Sales forecast case study
description: How weekly CRM data became a machine learning forecast and a Power BI report that shows where the quarter will land and which deals need attention.
template: case-study.html
image: sales-forecast.png
section: Work
headline: A sales forecast that proves it can be trusted.
lead: Weekly CRM data feeds a machine learning model that scores every open deal, checks itself, and shows where the quarter will land.
hero:
  image: assets/case-studies/halden/forecast.webp
  alt: Forecast page of the Halden Power BI report
  caption: 'The Forecast page: the model’s call for the quarter, its range, the chance of hitting quota, and how each method has moved week by week.'
facts:
- label: Company
  text: Halden Equipment Co., a B2B seller of warehouse equipment with 10 reps on two teams
- label: Problem
  text: The quarterly forecast was a guess, and stalled deals stayed on it for months
- label: Delivered
  text: A weekly data pipeline, a win model that retrains itself, and a five-page Power BI report
- label: My role
  text: Sole builder, from the data through the model and the report
disclosure: 'Halden is a fictional company and its CRM data is simulated, with realistic patterns built in on purpose. The system itself runs live: every Monday a new week of data is loaded, scored and checked.'
challenge:
  title: Will we hit the quarter, and which deals need attention?
  text: The head of sales has to answer both every Monday. The answers on hand didn’t agree, and none could be checked.
  points:
  - The CRM used fixed stage probabilities nobody had revisited in years.
  - Rep commits swung with each rep’s habits.
  - Stalled deals stayed in by having their close dates pushed.
  - Nobody knew how accurate past forecasts had been.
pipeline:
- CRM data, weekly
- Postgres
- dbt weekly snapshots
- Win model
- Drift checks, retraining
- Power BI report
approach:
- title: Snapshot the pipeline every week
  text: dbt rebuilds every open deal as it stood that week, so the model only learns from what was known at the time.
- title: Score every deal
  text: Each one gets a chance of being won this quarter, won later or lost. A simulation plays the quarter out 10,000 times to give a realistic range.
- title: Grade every method
  text: The model, the CRM’s stage probabilities and the reps’ commits are all measured against what past quarters actually closed.
- title: Keep the model honest
  text: It retrains every four weeks, or sooner if data and accuracy both drift. A new model goes live only if it beats the current one.
findings:
- title: The CRM was 21% above quota. The model was 4% short.
  text: At week 8 the CRM forecast sat around $10.8M against an $8.91M quota. The model said $8.55M, with a 38% chance of hitting it. Across finished quarters at the same point, the CRM method missed by 21.6% on average and the model by 10.2%.
- title: $23.4M scheduled to close. $3.9M expected.
  text: 'Most of the gap is early-stage deals with optimistic close dates. The rest is a review list: 127 late-stage deals worth $7.5M that the model gives under a 36% chance, each with its trend and the main reason.'
  image: assets/case-studies/halden/deal-risk.webp
  alt: Deal Risk page listing late-stage deals with low win chances
- title: More pipeline, but worse pipeline.
  text: New pipeline was up 54% on the usual pace while the win rate fell 5 points. Paid social brought 36% of new deals with an 11% win rate, against 26% to 39% for every other source.
  image: assets/case-studies/halden/conversion.webp
  alt: Conversion page showing pipeline growth and win rates by source
- title: The model checks itself every week.
  text: Deals it scored between 10% and 20% won 15% of the time. The same page shows each rep’s commit bias, including one who committed 90% more than they closed.
  image: assets/case-studies/halden/accuracy.webp
  alt: Accuracy page comparing forecast error by method
- title: Every deal explains itself.
  text: The largest deal on the review list had sat in Negotiation for 278 days, with its close date pushed 29 times. The model had marked it down long before.
  image: assets/case-studies/halden/deal-detail.webp
  alt: Deal detail page with win chance by week and the main factors
before_after:
- area: Quarter forecast
  before: Stage probabilities and rep commits that disagreed
  after: One forecast with a range, a chance of hitting quota and a track record
- area: Trust in the number
  before: Unknown; nobody checked past forecasts
  after: Every method graded against past quarters at the same week
- area: Deal reviews
  before: The biggest deals, or whoever was loudest
  after: A ranked list of at-risk deals, with the main reason for each
- area: Stalled deals
  before: Kept alive by pushing the close date
  after: Flagged by rule and by the model, with full history
cost: Everything runs on free tiers. The only paid piece is Power BI Pro, about $14 per user per month, for people who view the report online.
stack: Python, dbt, PostgreSQL, scikit-learn, LightGBM, SHAP, MLflow, Evidently, Prefect and Power BI.
next_step: A live HubSpot connection in place of the simulated data, and deal scores written back into the CRM.
code: https://github.com/almagall/halden-sales-forecast
closing:
  title: Not sure your forecast is telling you the truth?
  text: Book a free 30-minute call. Tell me how you forecast today and what you’d want to know earlier.
---
