import { Children, Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// react router and render 
import { RouterProvider } from "react-router/dom";
import Root from './Root/Root.jsx';
import BooksPage from './Pages/Bookspage.jsx'
import HomePage from './Pages/HomePage.jsx'
import { router } from './Routes/Routes.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router} />
  </StrictMode>,
)
