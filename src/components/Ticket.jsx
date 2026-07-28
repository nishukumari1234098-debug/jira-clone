import React from 'react';
import '../styles/ticket.css';
import { useUpdateTicketStatus } from '../hooks/useUpdateTicketStatus';

export const Ticket = ({ ticket, onDelete }) => {
  const { mutate: changeStatus } = useUpdateTicketStatus();

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    // Trigger optimistic mutation
    changeStatus({ ticketId: ticket.id, newStatus });
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete ${ticket.id}?`)) {
      try {
        await fetch(`http://localhost:5000/tickets/${ticket.id}`, {
          method: 'DELETE',
        });
        if (onDelete) onDelete(ticket.id);
      } catch (err) {
        console.error('Failed to delete ticket:', err);
      }
    }
  };

  return (
    <div className="ticket-card">
      <div className="ticket-meta">
        <span className="ticket-id">{ticket.id}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className={`priority-badge priority-${ticket.priority}`}>
            {ticket.priority}
          </span>
          <button className="btn-delete-icon" onClick={handleDelete} title="Delete Ticket">
            🗑️
          </button>
        </div>
      </div>

      <h4 className="ticket-title">{ticket.title}</h4>
      <p className="ticket-desc">{ticket.description}</p>

      <div className="ticket-tags">
        {ticket.tags?.map((tag, idx) => (
          <span key={idx} className="tag-pill">#{tag}</span>
        ))}
      </div>

      <div className="ticket-footer">
        <div className="ticket-assignee">
          <img
            src={ticket.assignee?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"}
            alt={ticket.assignee?.name}
            className="assignee-avatar"
          />
          <span className="assignee-name">{ticket.assignee?.name}</span>
        </div>

        {/* Optimistic Status Control */}
        <select
          value={ticket.status}
          onChange={handleStatusChange}
          className="status-selector"
        >
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </div>
  );
};

export default Ticket;