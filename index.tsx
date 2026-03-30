
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './src/i18n';
import { AdminLayout } from './src/AdminLayout';
import { TemplateList } from './src/TemplateList';
import { TemplateEditor } from './src/TemplateEditor';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <TemplateList />
      },
      {
        path: "templates",
        element: <TemplateList />
      },
      {
        path: "templates/new",
        element: <TemplateEditor />
      },
      {
        path: "templates/edit/:id",
        element: <TemplateEditor /> /* Handling edit logic will require fetching the doc inside the component */
      }
    ]
  }
]);

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
