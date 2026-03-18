import { useMemo } from 'react';
import { DataGrid } from './DataGrid';
import { EMPLOYEES_DATA } from '../data/employeesData';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const stats = useMemo(() => {
    const total = EMPLOYEES_DATA.length;
    const active = EMPLOYEES_DATA.filter((e) => e.isActive).length;
    const totalSalary = EMPLOYEES_DATA.reduce((sum, e) => sum + e.salary, 0);
    const avgSalary = total > 0 ? Math.round(totalSalary / total) : 0;
    const departments = new Set(EMPLOYEES_DATA.map((e) => e.department)).size;
    return { total, active, totalSalary, avgSalary, departments };
  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1 className="dashboard-title">FactWise Dashboard</h1>
        <p className="dashboard-subtitle">Employees &amp; analytics overview</p>
      </header>

      <section className="stats-cards">
        <div className="stat-card">
          <span className="stat-label">Total Employees</span>
          <span className="stat-value">{stats.total}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active</span>
          <span className="stat-value stat-success">{stats.active}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Payroll</span>
          <span className="stat-value">${stats.totalSalary.toLocaleString()}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Avg. Salary</span>
          <span className="stat-value">${stats.avgSalary.toLocaleString()}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Departments</span>
          <span className="stat-value">{stats.departments}</span>
        </div>
      </section>

      <section className="grid-section">
        <div className="grid-section-header">
          <h2>Employees Table</h2>
          <span className="row-count">{EMPLOYEES_DATA.length} rows</span>
        </div>
        <div className="grid-container">
          <DataGrid rowData={EMPLOYEES_DATA} />
        </div>
      </section>
    </div>
  );
};
