import React, { useEffect, useState } from 'react';
import { getTickets } from '../api/tickets';
import { Navbar } from '../components/Navbar';
import { Metrics } from '../components/Metrics';
import { Board } from '../components/Board';
import '../styles/board.css';

export const Home = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTickets()
      .then((data) => {
        setTickets(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const todo = tickets.filter((t) => t.status === 'todo').length;
  const inProgress = tickets.filter((t) => t.status === 'in_progress').length;
  const done = tickets.filter((t) => t.status === 'done').length;

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#6366f1' }}>
            <h3>Connecting to JSON Server...</h3>
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#e11d48' }}>
            <p>Error: {error}</p>
            <p>Make sure JSON Server is running on port 5000 (`npx json-server --watch db.json --port 5000`)</p>
          </div>
        ) : (
          <>
            <Metrics total={tickets.length} todo={todo} inProgress={inProgress} completed={done} />
            <Board tickets={tickets} />
          </>
        )}
      </main>
    </div>
  );
};

export default Home;