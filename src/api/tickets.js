const BASE_URL = "https://jira-clone-3.onrender.com/tickets";

export const getTickets = async () => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch tickets from JSON Server");
  }

  return await response.json();
};

export const updateTicketStatus = async (id, status) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error("Failed to update status");
  }

  return await response.json();
};