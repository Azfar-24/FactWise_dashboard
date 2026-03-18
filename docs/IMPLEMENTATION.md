# AG Grid — How It Was Used

This document describes how AG Grid is used in the FactWise Dashboard: setup, APIs, and features in use.

---

## 1. Packages & Imports

| Package | Version | Purpose |
|---------|---------|---------|
| **ag-grid-community** | ^35.1.0 | Core grid engine, modules, styles, types |
| **ag-grid-react** | ^35.1.0 | React component wrapper |

**Imports in the app:**

- **`src/main.tsx`:** `AllCommunityModule`, `ModuleRegistry` from `ag-grid-community`
- **`src/components/DataGrid.tsx`:** `AgGridReact` from `ag-grid-react`; `ColDef` from `ag-grid-community`; styles `ag-grid.css`, `ag-theme-alpine.css`

---

## 2. Module Registration

AG Grid v31+ uses a module system. Community features (sorting, filtering, pagination, etc.) are enabled by registering the community module **once**, before any grid is rendered.

**Where:** `src/main.tsx`

```ts
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);
```

This runs before `ReactDOM.createRoot(...)`, so every grid in the app can use sorting, filtering, pagination, and other community features without per-grid registration.

---

## 3. React Component Usage

The grid is rendered with the **`AgGridReact`** component from `ag-grid-react`.

**Where:** `src/components/DataGrid.tsx`

- The grid is wrapped in a `div` with classes `ag-theme-alpine` and a custom class for theming.
- **Required props:** `rowData`, `columnDefs`.
- **Optional props:** `defaultColDef`, plus the grid options listed below.

---

## 4. Column Definitions (ColDef)

Column behaviour and display are controlled via **column definitions** (`ColDef<T>[]`). The following properties are used:

| Property | Used for | Example |
|----------|----------|---------|
| **field** | Data key for the column | `'firstName'`, `'salary'` |
| **headerName** | Header label | `'First Name'`, `'Salary'` |
| **width** | Fixed column width (px) | `width: 80` (ID), `width: 90` (Age, Active) |
| **flex** | Relative width (flex grow) | `flex: 1` on most columns |
| **minWidth** | Minimum width (px) | `minWidth: 110`, `minWidth: 180` |
| **filter** | Enable column filter; type inferred or set explicitly | `filter: true` (text) or `filter: 'agNumberColumnFilter'` |
| **valueFormatter** | Format cell value for display (does not change data) | Currency: `$value.toLocaleString()`; Skills: `value.join(', ')`; Active: `'Yes'/'No'`; Manager: `value ?? '—'` |
| **cellClass** | CSS class(es) on the cell; can be string or function | `cellClass: (params) => params.value ? 'cell-active' : 'cell-inactive'` |

**Filter types in use:**

- **Text (default):** `filter: true` — used for string columns (name, email, department, position, etc.).
- **Number:** `filter: 'agNumberColumnFilter'` — used for `id`, `salary`, `age`, `performanceRating`, `projectsCompleted`.

---

## 5. Default Column Definition (defaultColDef)

Applied to all columns unless overridden in a specific `ColDef`:

| Property | Value | Effect |
|---------|--------|--------|
| **sortable** | `true` | All columns are sortable by default |
| **resizable** | `true` | All columns are resizable by default |

---

## 6. Grid Options (AgGridReact Props)

These are the main grid-level options used:

| Option | Value | Purpose |
|--------|--------|---------|
| **rowData** | `Employee[]` | Data source for rows (client-side) |
| **columnDefs** | `ColDef<Employee>[]` | Column definitions (see above) |
| **defaultColDef** | `{ sortable, resizable }` | Defaults for every column |
| **animateRows** | `true` | Row animations when data changes |
| **pagination** | `true` | Enable pagination |
| **paginationPageSize** | `10` | Default page size |
| **paginationPageSizeSelector** | `[10, 20, 50]` | Page size dropdown options |
| **domLayout** | `'normal'` | Normal DOM layout (no auto-height) |
| **suppressCellFocus** | `true` | No focus outline on cells |
| **rowSelection** | `'multiple'` | Allow multiple row selection |
| **suppressRowClickSelection** | `true` | Selection only via checkbox, not row click |

---

## 7. Theming

- **Base theme:** `ag-theme-alpine` (from `ag-grid-community/styles/ag-theme-alpine.css`).
- **Customisation:** Extra class `theme-dark` and `DataGrid.css` override AG Grid CSS variables (e.g. `--ag-background-color`, `--ag-header-background-color`, `--ag-foreground-color`, `--ag-row-hover-color`, `--ag-selected-row-background-color`) and add rules for scrollbar and pagination panel so the grid matches the app’s color palette.

---

## 8. Summary of AG Grid Features Used

- **Client-side row model** — all data passed as `rowData`.
- **Column definitions** — `field`, `headerName`, `width` / `flex` / `minWidth`, `filter`, `valueFormatter`, `cellClass`.
- **Default column def** — `sortable`, `resizable`.
- **Filtering** — text filter (default) and `agNumberColumnFilter`.
- **Sorting** — enabled via `defaultColDef.sortable`.
- **Pagination** — with configurable page size and selector.
- **Row selection** — multiple selection, checkbox-based (`suppressRowClickSelection`).
- **Row animation** — `animateRows`.
- **Theming** — Alpine theme + custom CSS variables and classes.

No enterprise/paid features are used; everything is from **AG Grid Community**.
