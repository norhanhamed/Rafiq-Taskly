
export default function Navbar() {
    return (
        <>
            <div className="flex justify-end gap-4 border border-[1px] border-[var(--Palette-Color-010)] bg-[var(--Background-Default)] pt-3 pr-6 pb-3 pl-6">
                <div>
                    <h2 className="text-label-meduim text-[var(--Primary-Default)] ">Mahmoud Taha</h2>
                    <h4 className="text-caption text-[var(--Primary-Default)] ">Project Manger</h4>
                </div>
                <div className="bg-[var(--Primary-Default)] rounded-8px w-[40px] h-10  flex justify-center items-center rounded-[8px]">
                    <h2 className=" text-label-large text-[var(--Background-Default)] ">MT</h2>
                </div>
            </div>
        </>
    )
}
