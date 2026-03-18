import { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import type { ColDef } from 'ag-grid-community';
import type { Employee } from '../types/employee';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import './DataGrid.css';

interface DataGridProps {
  rowData: Employee[];
}

const activeCellClass = (params: { value: boolean }) =>
  params.value ? 'cell-active' : 'cell-inactive';

export const DataGrid: React.FC<DataGridProps> = ({ rowData }) => {
  const columnDefs = useMemo<ColDef<Employee>[]>(
    () => [
      { field: 'id', headerName: 'ID', width: 80, filter: 'agNumberColumnFilter' },
      { field: 'firstName', headerName: 'First Name', flex: 1, minWidth: 110, filter: true },
      { field: 'lastName', headerName: 'Last Name', flex: 1, minWidth: 110, filter: true },
      { field: 'email', headerName: 'Email', flex: 1, minWidth: 180, filter: true },
      { field: 'department', headerName: 'Department', flex: 1, minWidth: 110, filter: true },
      { field: 'position', headerName: 'Position', flex: 1, minWidth: 140, filter: true },
      {
        field: 'salary',
        headerName: 'Salary',
        flex: 1,
        minWidth: 100,
        filter: 'agNumberColumnFilter',
        valueFormatter: (p) => (p.value != null ? `$${p.value.toLocaleString()}` : ''),
      },
      { field: 'hireDate', headerName: 'Hire Date', flex: 1, minWidth: 110, filter: true },
      { field: 'age', headerName: 'Age', width: 90, filter: 'agNumberColumnFilter' },
      { field: 'location', headerName: 'Location', flex: 1, minWidth: 100, filter: true },
      {
        field: 'performanceRating',
        headerName: 'Performance',
        width: 110,
        filter: 'agNumberColumnFilter',
        valueFormatter: (p) => (p.value != null ? p.value.toFixed(1) : ''),
      },
      {
        field: 'projectsCompleted',
        headerName: 'Projects',
        width: 100,
        filter: 'agNumberColumnFilter',
      },
      {
        field: 'isActive',
        headerName: 'Active',
        width: 90,
        filter: true,
        valueFormatter: (p) => (p.value ? 'Yes' : 'No'),
        cellClass: activeCellClass,
      },
      {
        field: 'skills',
        headerName: 'Skills',
        flex: 1,
        minWidth: 160,
        filter: true,
        valueFormatter: (p) => (Array.isArray(p.value) ? p.value.join(', ') : ''),
      },
      {
        field: 'manager',
        headerName: 'Manager',
        flex: 1,
        minWidth: 120,
        filter: true,
        valueFormatter: (p) => p.value ?? '—',
      },
    ],
    []
  );

  const defaultColDef = useMemo<ColDef>(
    () => ({
      sortable: true,
      resizable: true,
    }),
    []
  );

  return (
    <div className="ag-theme-alpine data-grid-wrapper theme-dark">
      <AgGridReact<Employee>
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        animateRows
        pagination
        paginationPageSize={10}
        paginationPageSizeSelector={[10, 20, 50]}
        domLayout="normal"
        suppressCellFocus
        rowSelection="multiple"
        suppressRowClickSelection
      />
    </div>
  );
};
