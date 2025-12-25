# Load Data Analyzer

Interactive web app for visualizing load simulation data with percentile analysis and time-based aggregation.

## Features

- Upload CSV files with load simulation data (supports ~1000 paths)
- View data at hourly, daily, or monthly resolution
- Multiple percentile views (P10, P25, P50, P75, P90, P95, P99)
- Interactive charts with zoom and pan
- Automatic UTC to US/Central timezone conversion
- Aggregation methods: Min, Max, Mean

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 and upload a CSV file to get started.

## CSV Format

Files should have UTC timestamps in the first column and numeric simulation path data in subsequent columns:

```csv
timestamp,path_1,path_2,path_3,...
2024-01-01T00:00:00Z,100.5,102.3,98.7,...
2024-01-01T01:00:00Z,105.2,107.1,103.4,...
```

## How It Works

The app calculates percentiles across all simulation paths for each time period. For daily/monthly views, it first aggregates each path using your chosen method (min/max/mean), then calculates percentiles across the aggregated values.

Percentile calculation uses linear interpolation to match NumPy/Pandas behavior:

Timezone conversion uses the browser's built-in Intl API to handle CST/CDT transitions properly.

## Project Structure

```
src/
├── components/        # React components
│   ├── ui/           # Reusable UI components
│   ├── Chart.tsx
│   ├── Controls.tsx
│   ├── FileUpload.tsx
│   └── Header.tsx
├── pages/            # Page components
│   └── Home.tsx
├── utils/            # Data processing utilities
│   ├── csvParser.ts
│   ├── percentile.ts
│   ├── timezone.ts
│   └── aggregation.ts
├── constants/        # App constants
├── helpers/          # Helper functions
├── types/            # TypeScript types
└── App.tsx
```

## Tech Stack

- React 18 + TypeScript
- Vite for dev/build
- ECharts for charts
- Tailwind CSS for styling

## Build

```bash
npm run build    # Build for production
npm run preview  # Preview production build
```
