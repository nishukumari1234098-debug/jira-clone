import React, { memo, useCallback } from 'react';
import { Ticket } from './Ticket';
import '../styles/board.css';
import { useUpdateTicketStatus } from '../hooks/useUpdateTicketStatus';

const COLUMNS = ['TODO', 'IN_PROGRESS', 'DONE'];

// 1. Column Component Definition
const ColumnComponent = ({ title, statusClass, tickets = [] }) => {
  const updateStatusMutation = useUpdateTicketStatus();

  // 2. useCallback: Isse handler re-render par wapas nahi banega (Performance Boost)
  const handleStatusChange = useCallback(
    (ticketId, newStatus) => {
      updateStatusMutation.mutate({ ticketId, newStatus });
    },
    [updateStatusMutation]
  );

  const normalizeStatus = (status) =>
    status ? String(status).toUpperCase() : '';

  return (
    <div className="board-column">
      <div className="column-header">
        <div className="column-title">
          <span className={`status-dot ${statusClass}`} />
          {title}
        </div>
        <span className="column-count">{tickets.length}</span>
      </div>

      <div className="tickets-wrapper">
        {tickets.map((t) => (
          <div key={t.id} className="ticket-card-container">
            {/* Ticket Component */}
            <Ticket ticket={t} />

            {/* Move Action Buttons */}
            <div
              className="move-actions"
              style={{ display: 'flex', gap: '4px', marginTop: '8px' }}
            >
              {COLUMNS.map((col) => {
                const isActive = normalizeStatus(t.status) === col;
                return (
                  <button
                    key={col}
                    onClick={() => handleStatusChange(t.id, col)}
                    style={{
                      fontSize: '10px',
                      padding: '3px 8px',
                      cursor: 'pointer',
                      background: isActive ? '#0284c7' : '#334155',
                      color: '#fff',
                      border: isActive ? '1px solid #38bdf8' : 'none',
                      borderRadius: '4px',
                      fontWeight: isActive ? 'bold' : 'normal',
                    }}
                  >
                    {col.replace('_', ' ')}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 3. React.memo: Unnecessary re-renders ko rokne ke liye
export const Column = memo(ColumnComponent);
export default Column;