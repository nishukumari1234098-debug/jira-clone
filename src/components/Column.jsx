import React from 'react';
import { Ticket } from './Ticket';
import '../styles/board.css';

export const Column = ({ title, statusClass, tickets }) => {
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
          <Ticket key={t.id} ticket={t} />
        ))}
      </div>
    </div>
  );
};

export default Column;