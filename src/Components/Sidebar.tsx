import { Link } from 'react-router'
import { useState } from 'react'

import Projects from '../assets/icons/Projects.svg?react'
import Logo from '../assets/icons/Logo.svg?react'

import Statictics from '../assets/icons/Statictics.svg?react'

import ActiveProjects from '../assets/icons/ActiveProjects.svg?react'
import Epics from '../assets/icons/Epics.svg?react'
import TopArrow from '../assets/icons/TopArrow.svg?react'   
import Members from '../assets/icons/Members.svg?react'     
import Details from '../assets/icons/Details.svg?react'

import Tasks from '../assets/icons/Tasks.svg?react'


export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false)

    const items = [
      
        {
            name: 'Epics',
            path: 'epics',
            Icon: Epics,
        },
        {
            name: 'Tasks',
            path: 'tasks',
            Icon: Tasks,
        },
         {
            name: 'Members',
            path: 'member',
            Icon: Members,
        },
          {
            name: 'Details',
            path: 'tasks',
            Icon: Details,
        },
    ]

    return (
        <>
            <div className="flex flex-col p-4 gap-4 bg-[var(--Palette-Color-003)] border border-2 h-[100vh]">
                <div className='pb-[32px]'> {/* logo */}
                    <div className='pr-2 pl-2 flex gap-2 '>
                        <Logo className="w-[18px] h-5 text-gray-500" />
                        <h1 className='pb-3 text-heading-h3'>TASKLY</h1>

                    </div>
                </div>

                <div className='flex flex-col gap-3 '>
                    <div className='flex gap-3 rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] hover:bg-white focus:bg-white  pt-2.5 pb-2.5 pr-3 pl-3 '>
                        <Projects className="w-[21px] h-5 text-[var(--Primary-Default)]" />
                        <Link to="projects" className='text-body-medium3 text-[var(--Primary-Default)]'>Projects</Link>
                    </div>
                    
                    <div className='flex gap-3 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] hover:bg-white focus:bg-white   pt-2.5 pb-2.5 pr-3 pl-3'>
                        <Statictics className="w-5 h-5 text-gray-500" />
                        <Link to="statictics" className='text-body-medium3 text-[var(--Primary-Default)]'>My Statistics</Link>
                    </div>

                </div>

                <div className='relative w-full"'>

                    {/* Dropdown Button */}
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center  gap-3  justify-between w-full p-3 rounded-tr-[6px] bg-[var(--Palette-Color-002)]"
                    >
                        <span className="flex items-center gap-3">
                            <ActiveProjects className="w-[21px] h-5 text-[var(--Primary-Default)]" />

                            <span className="text-body-medium3 text-[var(--Primary-Default)]">
                                Active Projects
                            </span>
                        </span>

                        <span className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                        <TopArrow />
                        </span>
                    </button>

                    {/* Dropdown Items */}
                    {isOpen && (
                        <div className="absolute top-full left-0 z-50  w-full  shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] border border-gray-100">

                            {items.map(({ name, path, Icon }) => (
                                <Link
                                    key={path}
                                    to={path}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-3 rounded-[4px] px-3 py-2.5 bg-[var(--Background-Default)] hover:bg-white focus:bg-white"
                                >
                                    <Icon className="w-[21px] h-5 text-[var(--Primary-Default)]" />

                                    <span className="text-body-medium3 text-[var(--Primary-Default)]">
                                        {name}
                                    </span>
                                </Link>
                            ))}

                        </div>
                    )}

                </div>
            </div>

        </>
    )
}
