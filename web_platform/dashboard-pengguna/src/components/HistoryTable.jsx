import React from 'react';
import './HistoryTable.css';
import foodIcon from '../assets/ph_money-fill.svg'; // Placeholder
import carIcon from '../assets/Icon.svg';
import toolIcon from '../assets/Icon-1.svg';
import plusIcon from '../assets/twemoji_plus-1.svg';

const HistoryTable = () => {
  const history = [
    {
      category: 'Makanan',
      icon: foodIcon,
      time: '05:00 PM',
      type: 'Harian',
      amount: 'Rp5.000',
      isExpense: true
    },
    {
      category: 'Transportasi',
      icon: carIcon,
      time: '04:00 PM',
      type: 'Harian',
      amount: 'Rp5.000',
      isExpense: true
    },
    {
      category: 'Peralatan',
      icon: toolIcon,
      time: '03:40 PM',
      type: 'Mingguan',
      amount: 'Rp5.000',
      isExpense: true
    },
    {
      category: 'Tambah Saldo',
      icon: plusIcon,
      time: '07:00 AM',
      type: '-',
      amount: 'Rp5.000',
      isExpense: false
    }
  ];

  return (
    <div className="history-section card">
      <div className="history-header">
        <h2 className="section-title">Riwayat Pengeluaran</h2>
        <button className="see-more-btn">Lainnya</button>
      </div>
      
      <table className="history-table">
        <thead>
          <tr>
            <th>Kategori</th>
            <th>Waktu Pengeluaran</th>
            <th>Jenis Pengeluaran</th>
            <th>Jumlah Pengeluaran</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item, index) => (
            <tr key={index}>
              <td>
                <div className="table-category">
                  <img src={item.icon} alt={item.category} />
                  <span>{item.category}</span>
                </div>
              </td>
              <td>{item.time}</td>
              <td>{item.type}</td>
              <td className={item.isExpense ? 'amount-expense' : 'amount-income'}>
                {item.isExpense ? item.amount : `+ ${item.amount}`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HistoryTable;
