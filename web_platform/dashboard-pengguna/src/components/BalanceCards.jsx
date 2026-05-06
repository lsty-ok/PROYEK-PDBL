import React from 'react';
import './BalanceCards.css';
import eyeIcon from '../assets/ph_eye-bold.svg';
import plusIcon from '../assets/twemoji_plus-1.svg';

const BalanceCards = () => {
  return (
    <div className="balance-cards-grid">
      <div className="card balance-card-main">
        <div className="card-header">
          <span className="card-title">Saldo Saya</span>
          <div className="card-actions">
            <img src={eyeIcon} alt="Lihat" className="action-icon" />
            <div className="plus-btn">
              <img src={plusIcon} alt="Tambah" />
            </div>
          </div>
        </div>
        <div className="card-value">Rp14.425.000</div>
      </div>

      <div className="card balance-card-secondary">
        <div className="card-header">
          <span className="card-title">Pengeluaran Hari Ini</span>
        </div>
        <div className="card-value">Rp425.000</div>
      </div>

      <div className="card balance-card-secondary">
        <div className="card-header">
          <span className="card-title">Pengeluaran Bulan Ini</span>
        </div>
        <div className="card-value">Rp1.425.000</div>
      </div>
    </div>
  );
};

export default BalanceCards;
