import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Dashboard from './Dashboard/dashboard.tsx';
import App from './App.tsx';
import Analytics from './Dashboard/pages/Analytics.tsx';
import DriverList from './Dashboard/pages/Driver list/DriverList.tsx';
import AddDriver from './Dashboard/pages/Add Driver/AddDriver.tsx';
import AddAmbulance from './Dashboard/pages/Add Ambulance/AddAmbulance.tsx';
import Ambulancelist from './Dashboard/pages/Ambulance list/Ambulancelist.tsx';
import Patientlist from './Dashboard/pages/Patients list/patientslist.tsx';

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
          { path: "addDriver", element: <AddDriver /> },
          { path: "Driverlist", element: <DriverList /> },
          { path: "addAmbulance", element: <AddAmbulance /> },
          { path: "Ambulancelist", element: <Ambulancelist /> },
          { path: "Patientslist", element: <Patientlist /> },




  
        ],
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
);
