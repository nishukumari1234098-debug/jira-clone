import React, { useState } from 'react';
import { useSubmit } from 'react-router-dom';

export const TicketForm = ({ onSuccess }) => {
  const submit = useSubmit();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return; // Prevent multiple clicks/submissions

    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);

    // React Router action trigger
    submit(formData, {
      method: 'post',
      action: '/create-ticket',
    });

    if (onSuccess) {
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="ticket-form">
      <div className="form-group">
        <label htmlFor="title">Issue Title</label>
        <input
          id="title"
          name="title"
          type="text"
          required
          placeholder="e.g. Implement Webhook Handler"
          className="form-input"
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={3}
          required
          placeholder="Provide detailed context..."
          className="form-textarea"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue="todo" className="form-select">
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" defaultValue="medium" className="form-select">
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {/* Dynamic Assignee Field Added */}
      <div className="form-group">
        <label htmlFor="assigneeName">Assignee</label>
        <select id="assigneeName" name="assigneeName" defaultValue="Aarav Sharma" className="form-select">
          <option value="Aarav Sharma">Aarav Sharma</option>
          <option value="Priya Verma">Priya Verma</option>
          <option value="Rohan Mehta">Rohan Mehta</option>
          <option value="Neha Kapoor">Neha Kapoor</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="tags">Tags (comma separated)</label>
        <input
          id="tags"
          name="tags"
          type="text"
          placeholder="Auth, Security, Frontend"
          className="form-input"
        />
      </div>

      <div className="modal-footer">
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create Ticket'}
        </button>
      </div>
    </form>
  );
};

export default TicketForm;