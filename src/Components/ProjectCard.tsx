import { Link, useNavigate } from "react-router";
import Epics from '../assets/projectCardIcon/Epics.svg?react'
import Tasks from '../assets/projectCardIcon/Tasks.svg?react'
import Members from '../assets/projectCardIcon/Members.svg?react'
import Edit from '../assets/projectCardIcon/Edit.svg?react'


export default function ProjectCard({ projectInfo }) {
  const { description, name, created_at } = projectInfo;
  const navigate = useNavigate()
  return (
    <>
      <div
        className=" flex flex-col gap-4 rounded-2 cursor-pointer border-[1px] border-dashed border-[var(--Palette-Color-021)] p-[24px] bg-[var(--Background-Default)] ">
        <div className="flex flex-col gap-2">   {/* main content */}
          <div className="flex flex-col" onClick={() => { navigate(`/projects/${projectInfo.id}/epics`) }}>
            <h2 className="text-heading2-h3 text-[var(--Primary-Default)]">{name}</h2>
            <div className="text-body-medium-2 text-[var(--Palette-Color-001) line-clamp-3 ">{description}</div>
          </div>
          {/* nav links */}
          <ul className="flex pt-[10px] gap-[4px] overflow-hidden ">
            <li>
              <Link  to={`/projects/${projectInfo.id}/epics`}> <Epics /> </Link>
            </li>
            <li>
              <Link to='/tasks'><Tasks /></Link>
            </li>
            <li>
              <Link to='/members'><Members /> </Link>
            </li>
            <li>
              <Link to={`/edit/%{projectInfo.id}`}
              state={{projectname:projectInfo.name}}><Edit /> </Link>
            </li>
          </ul>
        </div>
        {/* created at */}
        <div className="flex justify-between border-t border-[var(--Palette-Color-016)] pt-4 pr-0" >
          <p className="text-caption uppercase text-[var(--Palette-Color-007)] " >Created at </p>
          <p className="text-[var(--Palette-Color-001)] text-body-medium ">
            {new Date(created_at).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </div>
    </>
  )
}
