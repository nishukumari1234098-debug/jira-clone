<<<<<<< HEAD
const BASE_URL = 'http://localhost:3000/tickets';
=======
const BASE_URL = "https://jira-backend.onrender.com/tickets";
>>>>>>> feature/day-6

export const getTickets = async () => {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch tickets from JSON Server');
  }
  return await response.json();
};

export const updateTicketStatus = async (id, status) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) {
    throw new Error('Failed to update status');
  }
  return await response.json();
};