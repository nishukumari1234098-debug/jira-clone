import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import { createTicketAction } from '../pages/CreateTicket';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/create-ticket',
    action: createTicketAction,
  }
]);

export default router;