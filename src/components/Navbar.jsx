import React from 'react';
import '../styles/navbar.css';

<<<<<<< HEAD
export const Navbar = () => {
=======
export const Navbar = ({ searchQuery, setSearchQuery, activeTab, setActiveTab }) => {
  const modalRef = useRef(null);

  const handleOpenModal = () => {
    modalRef.current?.openModal();
  };

  const handleCloseModal = () => {
    modalRef.current?.closeModal();
  };

>>>>>>> feature/day-6
  return (
    <nav className="navbar">
      <div className="brand-section">
        <div className="brand-logo">SF</div>
        <div>
          <h2 className="brand-title">SprintFlow</h2>
        </div>
      </div>

<<<<<<< HEAD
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
=======
        {/* Dynamic Tabs */}
        <ul className="nav-menu">
          <li
            className={`nav-item ${activeTab === 'active' ? 'active' : ''}`}
            onClick={() => setActiveTab('active')}
          >
            Active Sprint
          </li>
          <li
            className={`nav-item ${activeTab === 'backlog' ? 'active' : ''}`}
            onClick={() => setActiveTab('backlog')}
          >
            Product Backlog
          </li>
          <li
            className={`nav-item ${activeTab === 'velocity' ? 'active' : ''}`}
            onClick={() => setActiveTab('velocity')}
          >
            Velocity Matrix
          </li>
        </ul>

        {/* Live Search Input */}
        <div className="nav-actions">
          <input
            type="text"
            placeholder="Search issues..."
            className="search-box"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="btn-create" onClick={handleOpenModal}>
            + Create Issue
          </button>
        </div>
      </nav>

      <TicketModal ref={modalRef} title="Create New Issue">
        <TicketForm onSuccess={handleCloseModal} />
      </TicketModal>
    </>
>>>>>>> feature/day-6
  );
};

export default Navbar;