# FactWise Dashboard

A React dashboard built with **AG Grid** for client-side tabular data display. Uses a 20-row sample dataset with a clean, professional layout.

## Features

- **AG Grid** – Client-side rendering with sorting, filtering, pagination, and row selection
- **Summary cards** – Total orders, completed count, total revenue, and categories
- **Sample data** – 20 rows of order-style data (Order ID, Product, Category, Region, Amount, Date, Status, Customer)
- **Responsive layout** – Dark-themed dashboard with Alpine-style grid

## Tech stack

- React 18 + TypeScript
- Vite 4
- AG Grid Community (ag-grid-react, ag-grid-community)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # preview production build
```

## Project structure

```
src/
  components/
    Dashboard.tsx   # Dashboard layout + summary cards
    Dashboard.css
    DataGrid.tsx    # AG Grid wrapper with column defs
  data/
    sampleData.ts   # 20-row sample dataset
  types/
    dashboard.ts    # TypeScript types for row data
```
