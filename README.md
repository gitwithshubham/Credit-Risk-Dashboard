# Credit Risk Dashboard

A professional credit risk analytics dashboard built with React and Chart.js.

## Features

- **KPI Cards** — Total exposure, NPL ratio, ECL, and provision coverage with trend indicators
- **ECL Trend Chart** — Monthly Expected Credit Loss vs risk threshold
- **Risk Grade Donut** — Portfolio breakdown by credit grade (AAA–A, BBB, BB, B)
- **Exposure Stacked Bar** — Performing vs watchlist vs non-performing loans by month
- **Sector Concentration** — Visual breakdown of portfolio across industries
- **Score Distribution** — Borrower credit score band analysis
- **Counterparty Table** — Top exposures with PD, LGD, grade, and utilization meters

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Chart.js + react-chartjs-2 | Data visualization |
| lucide-react | Icons |
| CSS Modules | Scoped component styles |
| Vercel | Deployment |

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Build for Production

```bash
npm run build
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx / .module.css
│   ├── KPICard.jsx / .module.css
│   ├── Card.jsx / .module.css
│   ├── ECLLineChart.jsx
│   ├── RiskGradeDonut.jsx
│   ├── ScoreDistBar.jsx
│   ├── ExposureStackedBar.jsx
│   ├── CounterpartyTable.jsx / .module.css
│   └── SectorBars.jsx
├── data/
│   └── mockData.js
├── App.jsx / App.module.css
└── index.js / index.css
```

## Resume Description

> Built a credit risk analytics dashboard in React.js visualizing $4.8B portfolio exposure using Chart.js. Features include ECL trend analysis, risk grade distribution (donut chart), counterparty exposure tables with PD/LGD metrics, sector concentration charts, and borrower credit score distribution. Deployed on Vercel with responsive CSS Modules layout.
