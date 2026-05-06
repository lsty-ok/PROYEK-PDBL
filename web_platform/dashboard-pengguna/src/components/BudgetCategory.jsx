import React from 'react';
import './BudgetCategory.css';
import toolIcon from '../assets/Icon-1.svg';
import carIcon from '../assets/Icon.svg';
import cosmeticIcon from '../assets/icon-park-solid_cosmetic-brush.svg';
import warningIcon from '../assets/ph_minus.svg';
import checkIcon from '../assets/material-symbols_check-rounded.svg';

const CategoryCard = ({ title, icon, percentage, amount, status, statusIcon, color }) => {
  return (
    <div className="category-card">
      <div className="card-top">
        <div className="category-info">
          <img src={icon} alt={title} className="category-icon" />
          <span className="category-title">{title}</span>
        </div>
        <div className={`status-badge ${status}`}>
          <img src={statusIcon} alt={status} />
        </div>
      </div>
      <div className="card-body">
        <div className="progress-container">
          <div 
            className="circular-progress" 
            style={{ 
              background: `conic-gradient(${color} ${percentage * 3.6}deg, #F3F4F6 0deg)` 
            }}
          >
            <div className="progress-inner">
              <span className="percentage-val">{percentage}%</span>
              <span className="percentage-label">Terpakai</span>
            </div>
          </div>
        </div>
        <div className="amount-info">
          <span className="amount-label">Tersisa</span>
          <span className="amount-val">{amount}</span>
        </div>
      </div>
    </div>
  );
};

const BudgetCategory = () => {
  const categories = [
    {
      title: 'Makanan',
      icon: toolIcon, // Placeholder for food
      percentage: 100,
      amount: 'Rp0',
      status: 'warning',
      statusIcon: warningIcon,
      color: '#EF4444'
    },
    {
      title: 'Peralatan',
      icon: toolIcon,
      percentage: 50,
      amount: 'Rp12.700.000',
      status: 'success',
      statusIcon: checkIcon,
      color: '#10B981'
    },
    {
      title: 'Transportasi',
      icon: carIcon,
      percentage: 90,
      amount: 'Rp100.000',
      status: 'info',
      statusIcon: checkIcon, // Using check for now
      color: '#F59E0B'
    },
    {
      title: 'Kosmetik',
      icon: cosmeticIcon,
      percentage: 90,
      amount: 'Rp100.000',
      status: 'info',
      statusIcon: checkIcon,
      color: '#F59E0B'
    }
  ];

  return (
    <div className="budget-category-section">
      <h2 className="section-title">Kategori Budget</h2>
      <div className="category-grid">
        <button className="nav-arrow left">&lt;</button>
        {categories.map((cat, index) => (
          <CategoryCard key={index} {...cat} />
        ))}
        <button className="nav-arrow right">&gt;</button>
      </div>
    </div>
  );
};

export default BudgetCategory;
