import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout'
import Tasks from './pages/Tasks'


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      
      {
        path: "tasks",
        element: <Tasks />
      }
    
    ]
  }
])


export default function App() {
  return <RouterProvider router={router} />;
}
