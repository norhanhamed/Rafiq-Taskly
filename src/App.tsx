
import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import Signup from './Auth/SignUp'
import Login from './Auth/Login'
import Layout from './Components/Layout'
import Projects from './Pages/Projects/Projects'
import Statictics from './Pages/Statictics'
import Tasks from './Pages/Tasks'
import Member from './Pages/Member'
import Epics from './Pages/Epics'
import { SidebarProvider } from './Context/SidebarContext'
import ActiveProjects from './Pages/ActiveProjects'
import ProtectedRoute from './Auth/ProtectedRoute'
import { Toaster } from 'react-hot-toast'
import ProjectsProvider from './Context/Project.Context'

function App() {
  const router = createBrowserRouter([
    {
      element: <ProtectedRoute />,
      children: [
        {
          path: '/',
          element: (
            <SidebarProvider>
              <ProjectsProvider>
                <Layout />
              </ProjectsProvider>
            </SidebarProvider>
          ),
          children: [
            { path: 'projects', element: <Projects /> },
            { path: 'activeProjects', element: <ActiveProjects /> },
            { path: 'statictics', element: <Statictics /> },
            { path: 'tasks', element: <Tasks /> },
            { path: 'member', element: <Member /> },
            { path: 'epics', element: <Epics /> },
          ],
        },
      ],
    },
    { path: 'sign-up', element: <Signup /> },
    { path: 'login', element: <Login /> },
  ])

  return (
    <>
      <Toaster position="top-right" />
      <RouterProvider router={router} />
    </>
  )
}

export default App
