import { Link } from 'react-router'
import EmptyProj from '../../assets/icons/EmptyProj.svg?react'

export default function EmptyProjects() {
    return (
        <div >

            <div className="flex flex-col gap-9 items-center justify-center pt-[193px] pb-[193px]">
                <div className="rounded-[8px]">
                    <EmptyProj />
                </div>

                <div className="flex flex-col gap-3 items-center justify-center">
                    <h2 className="text-[var(--Primary-Default)] text-body-display-meduim">
                        No Projects
                    </h2>

                    <p className="w-full max-w-[434px] text-center text-heading2-h3 text-[var(--Palette-Color-001)]">
                        You don’t have any projects yet. Start by defining
                        your first architectural workspace to begin tracking tasks and epics.
                    </p>
                </div>

                <button className="text-heading2-h3 p-[16px_32px] text-[var(--Background-Default)] bg-linear-to-r from-[#003D9B] to-[#0052CC] rounded-[4px]">
                    <Link to='/projects/add' >Create New Project </Link>
                </button>
            </div>
        </div>
    )
}