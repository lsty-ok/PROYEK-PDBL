import React from 'react';
import BalanceCards from '../components/BalanceCards';
import BudgetCategory from '../components/BudgetCategory';
import HistoryTable from '../components/HistoryTable';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="main-content">
      <header className="dashboard-header">
        <h1>Beranda</h1>
      </header>
      
      <BalanceCards />
      <BudgetCategory />
      <HistoryTable />
    </div>
  );
};

export default Dashboard;
