import React from 'react';
import '../styles/ticket.css';

export const Ticket = ({ ticket }) => {
  return (
    <div className="ticket-card">
      <div className="ticket-meta">
        <span className="ticket-id">{ticket.id}</span>
        <span className={`priority-badge priority-${ticket.priority}`}>
          {ticket.priority}
        </span>
      </div>

      <h4 className="ticket-title">{ticket.title}</h4>
      <p className="ticket-desc">{ticket.description}</p>

      {ticket.tags && (
        <div className="ticket-tags">
          {ticket.tags.map((tag) => (
            <span key={tag} className="tag-pill">#{tag}</span>
          ))}
        </div>
      )}

      <div className="ticket-footer">
        <div className="ticket-assignee">
          <img
            src={ticket.assignee?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"}
            alt="Assignee"
            className="assignee-avatar"
          />
          <span className="assignee-name">{ticket.assignee?.name || 'Unassigned'}</span>
        </div>
      </div>
    </div>
  );
};

export default Ticket;