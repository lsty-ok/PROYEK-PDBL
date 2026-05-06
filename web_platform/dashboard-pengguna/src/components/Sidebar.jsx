import React from 'react';
import './Sidebar.css';
import logo from '../assets/Group 2 2.svg';
import homeIcon from '../assets/icon-park-solid_home.svg';
import profileIcon from '../assets/icon-park-solid_people.svg';
import addIcon from '../assets/twemoji_plus.svg';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <img src={logo} alt="Budjet Logo" className="logo" />
      </div>
      
      <nav className="sidebar-nav">
        <p className="nav-label">Menu</p>
        <ul className="nav-list">
          <li className="nav-item active">
            <img src={homeIcon} alt="Beranda" />
            <span>Beranda</span>
          </li>
          <li className="nav-item">
            <img src={profileIcon} alt="Profil" />
            <span>Profil</span>
          </li>
          <li className="nav-item">
            <div className="add-icon-wrapper">
              <img src={addIcon} alt="Tambah" />
            </div>
            <span>Tambah</span>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn">Keluar</button>
      </div>
    </aside>
  );
};

export default Sidebar;
