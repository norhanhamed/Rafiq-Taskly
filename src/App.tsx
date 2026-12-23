
import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import Signup from './Auth/SignUp'
import Login from './Auth/Login'
import Layout from './Components/Layout'
import Projects from './Pages/Projects/Projects'
import Statictics from './Pages/Statictics'
import Tasks from './Pages/Tasks/Tasks'
import Member from './Pages/Members/Member'
import Epics from './Pages/Epics/Epics'
import { SidebarProvider } from './Context/SidebarContext'
import ActiveProjects from './Pages/ActiveProjects'
import ProtectedRoute from './Auth/ProtectedRoute'
import { Toaster } from 'react-hot-toast'
import Add from './Pages/Projects/Add'
import Details from './Pages/Projects/Details'
import ForgetPassword from './Auth/ForgetPassword/ForgetPassword'
import ResetPassword from './Auth/ResetPassword/ResetPassword'
import ProjectDetails from './Pages/Projects/ProjectDetails'
import { AuthProvider } from './Context/AuthContext'
import AddEpics from './Pages/Epics/AddEpics'

function App() {
  const router = createBrowserRouter([
    {
      element: <ProtectedRoute />,
      children: [
        {
          path: '/',
          element: (
            <SidebarProvider>
              <Layout />
            </SidebarProvider>
          ),
          children: [
            { path: 'projects', element: <Projects /> },
            { path: 'activeProjects', element: <ActiveProjects /> },
            { path: 'statictics', element: <Statictics /> },
            { path: 'tasks', element: <Tasks /> },
            { path: 'members', element: <Member /> },
            { path: 'edit', element: <Details /> },
            { path: 'edit/:id', element: <ProjectDetails /> },
            // { path: 'epics', element: <Epics /> },
            { path: 'projects/:projectId/addEpics', element: <AddEpics /> },
            { path: 'projects/:projectId/epics', element: <Epics /> },
            { path: 'projects/add', element: <Add /> },

          ],
        },
      ],
    },
    { path: 'sign-up', element: <Signup /> },
    { path: 'login', element: <Login /> },
    { path: 'ForgetPassword', element: <ForgetPassword /> },
    { path: 'resetPassword', element: <ResetPassword /> },

  ])

  return (
    <>
      <AuthProvider>
        <Toaster position="top-right" />
        <RouterProvider router={router} />
      </AuthProvider>
    </>
  )
}

export default App
