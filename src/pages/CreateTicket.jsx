import { redirect } from 'react-router-dom';

// Avatar mapping for chosen team members
const avatars = {
  'Aarav Sharma': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
  'Priya Verma': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
  'Rohan Mehta': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
  'Neha Kapoor': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
};

export const createTicketAction = async ({ request }) => {
  const formData = await request.formData();
  
  const tagsInput = formData.get('tags') || '';
  const tagsArray = tagsInput.split(',').map((tag) => tag.trim()).filter(Boolean);
  const selectedAssignee = formData.get('assigneeName') || 'Aarav Sharma';

  const newTicket = {
    id: `JIRA-${Math.floor(100 + Math.random() * 900)}`,
    title: formData.get('title'),
    description: formData.get('description'),
    status: formData.get('status'),
    priority: formData.get('priority'),
    tags: tagsArray.length > 0 ? tagsArray : ['General'],
    assignee: {
      name: selectedAssignee,
      avatar: avatars[selectedAssignee] || avatars['Aarav Sharma']
    }
  };

  try {
    const response = await fetch('http://localhost:5000/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTicket),
    });

    if (!response.ok) {
      throw new Error('Failed to create ticket');
    }
  } catch (error) {
    console.error('Error adding ticket:', error);
  }

  return redirect('/');
};