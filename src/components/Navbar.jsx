import React, { useRef } from 'react';
import '../styles/navbar.css';
import { TicketModal } from './TicketModal';
import { TicketForm } from './TicketForm';

export const Navbar = () => {
  const modalRef = useRef(null);

  const handleOpenModal = () => {
    modalRef.current?.openModal();
  };

  const handleCloseModal = () => {
    modalRef.current?.closeModal();
  };

  return (
    <>
      <nav className="navbar">
        <div className="brand-section">
          <div className="brand-logo">SF</div>
          <div>
            <h2 className="brand-title">SprintFlow</h2>
          </div>
          <span className="brand-badge">OBSIDIAN v2</span>
        </div>

        <ul className="nav-menu">
          <li className="nav-item active">Active Sprint</li>
          <li className="nav-item">Product Backlog</li>
          <li className="nav-item">Velocity Matrix</li>
        </ul>

        <div className="nav-actions">
          <input type="text" placeholder="Search issues..." className="search-box" />
          <button className="btn-create" onClick={handleOpenModal}>
            + Create Issue
          </button>
        </div>
      </nav>

      <TicketModal ref={modalRef} title="Create New Issue">
        <TicketForm onSuccess={handleCloseModal} />
      </TicketModal>
    </>
  );
};

export default Navbar;