
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from 'react-router'
import './App.css'
import Signup from './Auth/SignUp'
import Login from './Auth/Login'
import Layout from './Components/Layout'
import Projects from './Pages/Projects'
import Home from './Pages/Home'
import Statictics from './Pages/Statictics'
import Tasks from './Pages/Tasks'
import Member from './Pages/Member'
import Epics from './Pages/Epics'


function App() {


  const router = createBrowserRouter([
    {
      path: "", element: <Layout />, children: [
        { path: "/", element: <Home /> },
        { path: "projects", element: <Projects /> },
        { path: "statictics", element: <Statictics /> },
        { path: "tasks", element: <Tasks /> },
        { path: "member", element: <Member /> },
        { path: "epics", element: <Epics /> },



      ]
    },
    { path: "sign-up", element: <Signup /> },
    { path: "login", element: <Login /> },

  ])

  return (
    <RouterProvider router={router} />

  )
}

export default App
