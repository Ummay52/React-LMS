import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Home from './pages/Home'; 
import Courses from './pages/Courses';
import ContactUs from './pages/Contact';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
let allroutes = createBrowserRouter([
  {
    path: '/',
    element: <Home />, // Home already includes Header and Footer
  },
  {
    path: '/courses',
    element: <Courses />, // Add Header/Footer to Courses component too
  },
  {
    path: '/contact',
    element: <ContactUs />, // Add Header/Footer to Contact component too
  }
]);

root.render(
  <React.StrictMode>
    <RouterProvider router={allroutes} /> 
  </React.StrictMode>
);

reportWebVitals();