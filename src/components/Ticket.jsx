<<<<<<< HEAD
import React from 'react';
import '../styles/ticket.css';

export const Ticket = ({ ticket }) => {
=======
import React, { memo } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useUpdateTicketStatus } from '../hooks/useUpdateTicketStatus';
import '../styles/ticket.css';

const TicketComponent = ({ ticket }) => {
  const queryClient = useQueryClient();
  const { mutate: changeStatus } = useUpdateTicketStatus();

  // Instant Delete Mutation (No Refresh Needed)
  const deleteMutation = useMutation({
    mutationFn: async (ticketId) => {
      const response = await fetch(
        `http://localhost:5000/tickets/${ticketId}`,
        { method: 'DELETE' }
      );
      if (!response.ok) throw new Error('Failed to delete ticket');
      return response.json();
    },
    onMutate: async (ticketId) => {
      await queryClient.cancelQueries({ queryKey: ['tickets'] });
      const previousTickets = queryClient.getQueryData(['tickets']);

      // UI se instantly remove kar do
      queryClient.setQueryData(['tickets'], (oldTickets = []) =>
        oldTickets.filter((t) => String(t.id) !== String(ticketId))
      );

      return { previousTickets };
    },
    onError: (err, variables, context) => {
      if (context?.previousTickets) {
        queryClient.setQueryData(['tickets'], context.previousTickets);
      }
      alert('Failed to delete ticket.');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    // Status update trigger karein
    changeStatus({ ticketId: ticket.id, newStatus });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete ${ticket.id}?`)) {
      deleteMutation.mutate(ticket.id);
    }
  };

  // Safe value matching for dropdown option selected state
  const currentStatus = String(ticket.status || '').toLowerCase().replace(/[-]/g, '_');

>>>>>>> feature/day-6
  return (
    <div className="ticket-card">
      <div className="ticket-meta">
        <span className="ticket-id">{ticket.id}</span>
<<<<<<< HEAD
        <span className={`priority-badge priority-${ticket.priority}`}>
          {ticket.priority}
        </span>
=======
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className={`priority-badge priority-${ticket.priority}`}>
            {ticket.priority}
          </span>
          <button
            className="btn-delete-icon"
            onClick={handleDelete}
            title="Delete Ticket"
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            🗑️
          </button>
        </div>
>>>>>>> feature/day-6
      </div>

      <h4 className="ticket-title">{ticket.title}</h4>
      <p className="ticket-desc">{ticket.description}</p>

<<<<<<< HEAD
      {ticket.tags && (
        <div className="ticket-tags">
          {ticket.tags.map((tag) => (
            <span key={tag} className="tag-pill">#{tag}</span>
          ))}
        </div>
      )}
=======
      <div className="ticket-tags">
        {ticket.tags?.map((tag, idx) => (
          <span key={idx} className="tag-pill">
            #{tag}
          </span>
        ))}
      </div>
>>>>>>> feature/day-6

      <div className="ticket-footer">
        <div className="ticket-assignee">
          <img
<<<<<<< HEAD
            src={ticket.assignee?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"}
            alt="Assignee"
=======
            src={
              ticket.assignee?.avatar ||
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'
            }
            alt={ticket.assignee?.name}
>>>>>>> feature/day-6
            className="assignee-avatar"
          />
          <span className="assignee-name">{ticket.assignee?.name || 'Unassigned'}</span>
        </div>
<<<<<<< HEAD
=======

        {/* Optimistic Status Dropdown */}
        <select
          value={currentStatus}
          onChange={handleStatusChange}
          className="status-selector"
        >
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
>>>>>>> feature/day-6
      </div>
    </div>
  );
};

// Memoized Export for Day 6 Performance
export const Ticket = memo(TicketComponent);
export default Ticket;