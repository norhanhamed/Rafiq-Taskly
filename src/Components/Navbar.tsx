import { useContext } from 'react'
import { SidebarContext } from '../Context/SidebarContext'
import MenuBarButton from '../assets/icons/MenuBarButton.svg?react'
import { AuthContext } from '../Context/AuthContext'

export default function Navbar() {
    const { isOpen, setIsOpen } = useContext(SidebarContext)
    const auth = useContext(AuthContext)
    const user = auth?.user
    console.log('Navbar user:', user)

    return (
        <>
            <div className="flex justify-between gap-4 border border-[1px] border-[var(--Palette-Color-010)] bg-[var(--Background-Default)] pt-3 pr-6 pb-3 pl-6">
                <MenuBarButton
                    className="h-5 w-[18px] cursor-pointer md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                />

                <div className='flex gap-4 justify-end ml-auto' >
                    <div className='hidden  md:block'>
                    <h2 className="text-label-meduim text-[var(--Primary-Default)]">
                        {user?.name}
                    </h2>

                    <h4 className="text-caption text-[var(--Primary-Default)]">
                        {user?.department}
                    </h4>
                </div>

                <div className="bg-[var(--Primary-Default)] rounded-8px flex h-10 w-[40px] items-center justify-center rounded-[8px]">
                    <h2 className="text-label-large text-[var(--Background-Default)]">
                        {user?.name
                            ?.split(' ')
                            .map((word) => word[0])
                            .join('')
                            .slice(0, 2)
                            .toUpperCase()}
                    </h2>
                </div>
                </div>
            </div>
        </>
    )
}