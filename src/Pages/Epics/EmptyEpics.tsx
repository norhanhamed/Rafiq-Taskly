import { Link } from 'react-router'
import EmptyProj from '../../assets/icons/EmptyProj.svg?react'
import AddEpics from '../../assets/icons/AddEpics.svg?react'

export default function EmptyEpics() {
    return (
        <div >

            <div className="flex flex-col gap-9 items-center justify-center pt-[193px] pb-[193px]">
                <div className="rounded-[8px]">
                    <EmptyProj />
                </div>

                <div className="flex flex-col gap-3 items-center justify-center">
                    <h2 className="text-[var(--Primary-Default)] text-body-display-meduim">
                        No epics in this project yet.
                    </h2>

                    <p className="w-full max-w-[434px] text-center text-heading2-h3 text-[var(--Palette-Color-001)]">
                        Break down your large project into manageable
                        epics to track progress better and maintain
                        architectural clarity.
                    </p>
                </div>

                <button className=" flex gap-3 text-heading2-h3 p-[16px_32px] text-[var(--Background-Default)] bg-linear-to-r from-[#003D9B] to-[#0052CC] rounded-[4px]">
                    <AddEpics/>
                    <Link to='/projects/add' >Create First Epic </Link>
                </button>
            </div>
        </div>
    )
}