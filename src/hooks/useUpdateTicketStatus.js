import { useMutation, useQueryClient } from '@tanstack/react-query';

// API function to update ticket status
const updateTicketStatus = async ({ ticketId, newStatus }) => {
  const response = await fetch(`http://localhost:5000/tickets/${ticketId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: newStatus }),
  });

  if (!response.ok) {
    throw new Error('Failed to update ticket status');
  }

  return response.json();
};

export const useUpdateTicketStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTicketStatus,

    // 1. Before network request completes: Optimistically update cache
    onMutate: async ({ ticketId, newStatus }) => {
      // Cancel any outgoing refetches for ['tickets'] so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ['tickets'] });

      // Snapshot the previous state (for rollback if error occurs)
      const previousTickets = queryClient.getQueryData(['tickets']);

      // Optimistically update to the new value in cache
      queryClient.setQueryData(['tickets'], (oldTickets = []) =>
        oldTickets.map((ticket) =>
          ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
        )
      );

      // Context return object for onError rollback
      return { previousTickets };
    },

    // 2. If the mutation fails, rollback using context
    onError: (err, newTicket, context) => {
      if (context?.previousTickets) {
        queryClient.setQueryData(['tickets'], context.previousTickets);
      }
      alert('Failed to move ticket. Rolling back changes!');
    },

    // 3. Always refetch after error or success to keep server sync
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });
};