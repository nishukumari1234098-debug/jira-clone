import React from 'react';
import '../styles/navbar.css';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="brand-section">
        <div className="brand-logo">SF</div>
        <div>
          <h2 className="brand-title">SprintFlow</h2>
        </div>
      </div>

      <ul className="nav-menu">
        <li className="nav-item active">Kanban Board</li>
        <li className="nav-item">Sprint Backlog</li>
        <li className="nav-item">Analytics</li>
      </ul>

      <div className="nav-actions">
        <input type="text" placeholder="Search tickets..." className="search-box" />
        <button className="btn-create">+ New Ticket</button>
      </div>
    </nav>
  );
};

export default Navbar;