import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from './routes/homePage/HomePage.jsx';
import RegisterPage from './routes/registerPage/RegisterPage.jsx';
import ClimaPage from './routes/climaPage/ClimaPage.jsx';


const router = createBrowserRouter([
  {
    element: <App/>,
    children: [
      {
        path: "/",
        element: <HomePage/>
      },
      {
        path: "/cadastro",
        element: <RegisterPage/>
      },
      {
        path: "/clima",
        element: <ClimaPage/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
