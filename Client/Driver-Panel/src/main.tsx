import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Dashboard from './Dashboard/dashboard.tsx';
import App from './App.tsx';
import Analytics from './Dashboard/pages/Analytics.tsx';
import Status from './Dashboard/pages/Update Status/status.tsx';

const router = createBrowserRouter([
 {
    path: "/",
    element: <App />, 
    children: [
      {
        path: "/",
        element: <Dashboard />,
        children: [
          { index: true, element: <Analytics /> },
          { path: "updateStatus", element: <Status /> },

        ],
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
);
