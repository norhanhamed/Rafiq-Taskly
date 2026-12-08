
import { Link ,useNavigate } from 'react-router'
import { useState, useContext } from 'react'
import { SidebarContext } from '../Context/SidebarContext'

import Projects from '../assets/icons/Projects.svg?react'
import Logo from '../assets/icons/Logo.svg?react'
import Statictics from '../assets/icons/Statictics.svg?react'
import ActiveProjects from '../assets/icons/ActiveProjects.svg?react'
import Epics from '../assets/icons/Epics.svg?react'
import TopArrow from '../assets/icons/TopArrow.svg?react'
import Members from '../assets/icons/Members.svg?react'
import Details from '../assets/icons/Details.svg?react'
import Tasks from '../assets/icons/Tasks.svg?react'
import logoutRequest from  './../Auth/logoutRequest' 
import Cookies from '../Utils/cookies'
import toast from 'react-hot-toast'

function Sidebar() {
  const { isOpen, setIsOpen } = useContext(SidebarContext)

  const [expand, setExpand] = useState(true)
  const [projectsIsOpen, setProjectsIsOpen] = useState(false)
  const [activeProjectsIsOpen, setActiveProjectsIsOpen] = useState(false)

  const items = [
    { name: 'Projects', path: 'projects', Icon: Projects },
    { name: 'Statictics', path: 'statictics', Icon: Statictics },
    {
      name: 'Active Projects',
      path: 'activeProjects',
      Icon: ActiveProjects,
      Children: [
        { name: 'Epics', path: 'epics', Icon: Epics },
        { name: 'Tasks', path: 'tasks', Icon: Tasks },
        { name: 'Members', path: 'member', Icon: Members },
        { name: 'Details', path: 'tasks', Icon: Details },
      ],
    },
    { name: 'Collabse', Icon: TopArrow },
    { name: 'LogOut', path: 'login', Icon: TopArrow },
  ]
const navigate = useNavigate()
  const handleLogout  = async()=>{
    const toastId = toast.loading('Logging out...')
    try {
      await logoutRequest()
          toast.success('Logged out successfully!', { id: toastId })
      navigate('/login')
      
    } catch (error) {
          toast.success('Logged out successfully!', { id: toastId })

          console.error('Logout error:', error)

    }
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex h-screen flex-col gap-4 border-2 bg-[var(--Palette-Color-003)] p-4 transition-all duration-300
        ${isOpen ? 'flex w-full' : 'hidden'}
        md:relative md:inset-auto md:z-auto md:flex md:h-[100vh]
        ${expand ? 'md:w-64' : 'md:w-16'}
      `}
    >
      {/* Logo */}
      <div className="pb-[32px]">
        <div className="flex gap-2 pr-2 pl-2">
          <Logo className="hidden h-5 w-[18px] text-gray-500 md:block" />

          {expand && <h1 className="pb-3 text-heading-h3">TASKLY</h1>}
        </div>
      </div>

      {/* Sidebar Items */}
      <ul className="flex grow flex-col gap-4">
        {items.map(({ name, path, Icon, Children }) => {
          if (name === 'Active Projects' && !projectsIsOpen) return null

          if (name === 'Collabse') {
            return (
              <div key={name} className="mt-auto flex flex-col gap-3">
                {items.slice(3).map(({ name, path, Icon }) => (
                  <li key={name} className="flex gap-3 rounded-[4px]">
                    <Link
                      to={path || '#'}
                     onClick={(e) => {
  if (name === 'Collabse') {
    e.preventDefault()
    setExpand(!expand)
  }

  if (name === 'LogOut') {
    e.preventDefault()
    handleLogout ()
  }
}}
                      className="group relative flex gap-3"
                    >
                      <span className="h-5 w-[21px]">
                        <Icon />
                      </span>

                      {expand && <span>{name}</span>}

                      {!expand && (
                        <span className="absolute left-full ml-3 hidden whitespace-nowrap rounded bg-gray-800 px-2 py-1 text-white group-hover:block">
                          {name}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </div>
            )
          }

          if (name === 'LogOut') return null

          return (
            <li key={name} className="flex flex-col gap-3">
              {/* Parent Item */}
              <Link
                to={path || '#'}
                onClick={() => {
                  if (name === 'Projects') {
                    setProjectsIsOpen(!projectsIsOpen)
                  }

                  if (name === 'Active Projects') {
                    setActiveProjectsIsOpen(!activeProjectsIsOpen)
                  }
                }}
                className="group relative flex gap-3"
              >
                <span className="h-5 w-[21px]">
                  <Icon />
                </span>

                {expand && <span>{name}</span>}

                {!expand && (
                  <span className="absolute left-full ml-3 hidden whitespace-nowrap rounded bg-gray-800 px-2 py-1 text-white group-hover:block">
                    {name}
                  </span>
                )}
              </Link>

              {/* Children */}
              {Children && (expand || activeProjectsIsOpen) &&
                Children.map((child) => (
                  <Link
                    key={child.name}
                    to={child.path}
                    className="group relative flex gap-3"
                  >
                    <span className="h-5 w-[21px]">
                      <child.Icon />
                    </span>

                    {expand && <span>{child.name}</span>}

                    {!expand && (
                      <span className="absolute left-full ml-3 hidden whitespace-nowrap rounded bg-gray-800 px-2 py-1 text-white group-hover:block">
                        {child.name}
                      </span>
                    )}
                  </Link>
                ))}
            </li>
          )
        })}
      </ul>

    </div>
  )
}

export default Sidebar
