import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.tsx'
import OrderNow from './OrderNow.tsx'
import Homepage from './Homepage.tsx'
import Menu from './Menu.tsx'
import ContactUs from './ContactUs.tsx'
import AboutPage from './AboutPage.tsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Homepage />
      },

      {
        path: 'delivery',
        element: <OrderNow />
      },

      {
        path: 'menu',
        element: <Menu />
      },

      {
        path: '/contacts',
        element: <ContactUs />
      },

      {
        path: '/about-us',
        element: <AboutPage />
      }
    ]

  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
