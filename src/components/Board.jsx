import React from 'react';
import { Column } from './Column';
import '../styles/board.css';

export const Board = ({ tickets }) => {
  const todo = tickets.filter((t) => t.status === 'todo');
  const inProgress = tickets.filter((t) => t.status === 'in_progress');
  const done = tickets.filter((t) => t.status === 'done');

  return (
    <div className="board-layout">
      <Column title="To Do" statusClass="status-todo" tickets={todo} />
      <Column title="In Progress" statusClass="status-progress" tickets={inProgress} />
      <Column title="Done" statusClass="status-done" tickets={done} />
    </div>
  );
};

export default Board;