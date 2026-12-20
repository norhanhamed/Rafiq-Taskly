
import { NavLink, useNavigate, useLocation } from 'react-router'
import { useState, useContext } from 'react'
import { SidebarContext } from '../Context/SidebarContext'

import Projects from '../assets/icons/Projects.svg?react'
import Logo from '../assets/icons/Logo.svg?react'
import Statictics from '../assets/icons/Statictics.svg?react'
import ActiveProjects from '../assets/icons/ActiveProjects.svg?react'
import Epics from '../assets/icons/Epics.svg?react'
import TopArrow from '../assets/icons/TopArrow.svg?react'
import Members from '../assets/icons/Members.svg?react'
import Edit from '../assets/icons/Edit.svg?react'
import Tasks from '../assets/icons/Tasks.svg?react'

import logoutRequest from './../Auth/logoutRequest'
import toast from 'react-hot-toast'

function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  const { isOpen, setIsOpen } = useContext(SidebarContext)

  const [expand, setExpand] = useState(true)
  const [projectsIsOpen, setProjectsIsOpen] = useState(false)

  const activeProjectsIsOpen = [
    '/activeProjects',
    '/epics',
    '/tasks',
    '/member',
  ].includes(location.pathname)

  const showActiveProjects = projectsIsOpen || activeProjectsIsOpen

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
        { name: 'Member', path: 'members', Icon: Members },
        { name: 'Details', path: 'edit', Icon: Edit },
      ],
    },
    { name: 'Collabse', Icon: TopArrow },
    { name: 'LogOut', path: 'login', Icon: TopArrow },
  ]

  // Handle Logout API
  const handleLogout = async () => {
    const toastId = toast.loading('Logging out...')

    try {
      await logoutRequest()
      toast.success('Logged out successfully!', { id: toastId })
      navigate('/login')
    } catch (error) {
      toast.error('Logout failed!', { id: toastId })
      console.error('Logout error:', error)
    }
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex h-screen flex-col gap-4
        overflow-y-auto border-2 bg-[var(--Palette-Color-003)] p-4
        transition-all duration-300
        ${isOpen ? 'flex w-full' : 'hidden'}
        md:sticky md:top-0 md:flex md:h-screen md:shrink-0
        ${expand ? 'md:w-64' : 'md:w-16'}
      `}
    >
      {/* Logo */}
      <div className="pb-[32px]">
        <div className="flex items-center justify-between gap-2 pr-2 pl-2">
          <div className="flex gap-2">
            <Logo className="hidden h-5 w-[18px] text-gray-500 md:block" />
            {expand && <h1 className="pb-3 text-heading-h3">TASKLY</h1>}
          </div>

          {/* Close Button - Mobile */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="text-xl text-gray-500 hover:text-white md:hidden"
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Sidebar Items */}
      <ul className="flex grow flex-col gap-4">
        {items.map(({ name, path, Icon, Children }) => {
          if (name === 'Active Projects' && !showActiveProjects) {
            return null
          }

          if (name === 'Collabse') {
            return (
              <div key={name} className="mt-auto flex flex-col gap-3">
                <li className="flex gap-3 rounded-[4px]">
                  <button
                    type="button"
                    onClick={() => setExpand(!expand)}
                    className="group relative flex gap-3"
                  >
                    <span className="h-5 w-[21px]">
                      <Icon />
                    </span>

                    {expand && <span>Collapse</span>}
                  </button>
                </li>

                <li className="flex gap-3 rounded-[4px]">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="group relative flex gap-3"
                  >
                    <span className="h-5 w-[21px]">
                      <TopArrow />
                    </span>

                    {expand && <span>LogOut</span>}
                  </button>
                </li>
              </div>
            )
          }

          if (name === 'LogOut') return null

          return (
            <li key={name} className="flex flex-col gap-3">
              {/* Parent Item */}
              <NavLink
                to={`/${path}`}
                onClick={() => {
                  if (name === 'Projects') {
                    setProjectsIsOpen(!projectsIsOpen)
                  }
                }}
                className={({ isActive }) =>
                  `group relative flex gap-3 rounded-md p-2
                  ${
                    isActive
                      ? 'bg-[var(--Palette-Color-008)] text-white'
                      : 'text-gray-500'
                  }`
                }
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
              </NavLink>

              {/* Children */}
              {Children &&
                (expand || activeProjectsIsOpen) &&
                Children.map((child) => (
                  <NavLink
                    key={child.name}
                    to={`/${child.path}`}
                    end
                    className={({ isActive }) =>
                      `group relative flex gap-3 rounded-md p-2
                      ${
                        isActive
                          ? 'bg-[var(--Palette-Color-008)] text-white'
                          : 'text-gray-500'
                      }`
                    }
                  >
                    <child.Icon />
                    {expand && <span>{child.name}</span>}
                  </NavLink>
                ))}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Sidebar
