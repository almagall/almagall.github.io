---
title: Cash flow case study
description: How QuickBooks and six spreadsheets became one Power BI report that shows a contractor where cash is stuck and which jobs lose money.
template: case-study.html
image: cash-flow.png
section: Work
headline: Profitable on paper. Short on cash.
lead: QuickBooks and six spreadsheets joined into one report that shows a contractor where cash is stuck and which jobs lose money.
hero:
  image: assets/case-studies/calder/watchlist.webp
  alt: Watchlist page of the Calder Interiors Power BI report
  caption: 'The Watchlist: eight rule-based checks, how much money each one involves, and whether it is getting better or worse than last month.'
facts:
- label: Company
  text: Calder Interiors Group, a $10.8M commercial interiors contractor
- label: Problem
  text: Short on cash, and unable to say which jobs and customers made money
- label: Delivered
  text: A pipeline from QuickBooks Online and six spreadsheets, and a six-page Power BI report
- label: My role
  text: Sole builder, from source systems through the report
disclosure: Calder is a fictional company. I generated realistic sample data, loaded it into a real QuickBooks Online sandbox, and pulled it back out the way I would for a client.
challenge:
  title: The books showed a profit. The credit line said otherwise.
  text: Revenue was growing, yet the company kept borrowing to cover the gaps. The answers were spread across systems that never met.
  points:
  - How low will cash get over the next quarter, and when?
  - Who owes us money, and how late do they really pay?
  - Which jobs make money, and which only look busy?
  - Where is money slipping out between the field, the office and the books?
pipeline:
- QuickBooks and spreadsheets
- Python extract
- Postgres
- SQL star schema
- Power BI report
approach:
- title: Pull every source into one place
  text: Python reads QuickBooks Online through its API, plus timesheets, payroll, budgets, change orders, schedules and planned payments.
- title: Fix problems upstream
  text: Duplicate customers, mislabeled jobs and bills entered twice are handled in SQL, so every report gets the same answers.
- title: Check before anyone sees it
  text: Totals reconcile to QuickBooks to the cent, and every figure was checked against an independent query.
- title: Build around decisions
  text: Each page answers one question an owner or controller asks every week.
findings:
- title: Cash is tight for a reason it can fix.
  text: The 13-week projection falls to $70K in late December, $80K below the minimum. Meanwhile $722K is tied up in overdue invoices, unbilled work and change orders never invoiced. That is about nine times the shortfall.
  image: assets/case-studies/calder/cash-credit-line.webp
  alt: Cash and credit line page with a 13-week projection
- title: One customer drives the collection problem.
  text: Meridian Health Partners owes 40% of open receivables and pays in 69 days on 45-day terms. Its share of revenue has tripled in two years, from 6.5% to 20.4%.
  image: assets/case-studies/calder/collections.webp
  alt: Collections page showing receivables by customer
- title: Restaurant jobs lose most of the planned profit.
  text: They earn 9.6% against a 24% plan, with labor 56% over the estimate. Separately, $199K of finished work hasn’t been billed on five of nine open jobs.
  image: assets/case-studies/calder/job-profitability.webp
  alt: Job profitability page comparing margin with plan by job type
- title: Money is leaking out between systems.
  text: $167K in approved change orders was never invoiced. Fourteen vendor bills were entered twice, $33K of them already paid. One subcontractor raised unit prices 14% in a year.
  image: assets/case-studies/calder/leakage.webp
  alt: Leakage page listing uninvoiced change orders and duplicate bills
- title: Every number traces back to a job.
  text: This restaurant build-out finished at a 2.1% margin with labor 70% over budget. The report shows exactly when its costs passed the budget.
  image: assets/case-studies/calder/job-detail.webp
  alt: Job detail page with cost against budget
before_after:
- area: Cash outlook
  before: Today’s bank balance and a gut feel
  after: A 13-week projection against the minimum
- area: Job profitability
  before: Known months after a job closed, if at all
  after: Margin against plan by job type, with labor and subcontractor overruns
- area: Change orders
  before: A spreadsheet nobody checked against invoices
  after: Every approved change order matched to billing, by age
- area: Where to start
  before: Whatever was loudest that week
  after: A ranked watchlist with dollar amounts and trends
cost: Everything runs on free tiers. The only paid piece is Power BI Pro, about $14 per user per month, for people who view the report online.
stack: QuickBooks Online API, Google Drive API, Python, PostgreSQL, SQL and Power BI.
next_step: Scheduled daily refreshes, saved monthly snapshots, and moving the SQL models to dbt with tests on each one.
code: https://github.com/almagall/calder-cashflow-job-profitability
closing:
  title: Running a project business on QuickBooks?
  text: Book a free 30-minute call. Tell me what you’re trying to answer about your cash or your jobs.
---
