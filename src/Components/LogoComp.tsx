
import Logo from '../assets/icons/Logo.svg?react'

export default function LogoComp() {
    return (
        <>
             <div className="pt-[32px] pl-[32px]">
                    <div className="flex gap-2 pr-2 pl-2">
                      <Logo className=" h-5 w-[18px] text-gray-500 " />
                      <h1 className="pb-3 text-heading-h3">TASKLY</h1>
                    </div>
                  </div>

        </>
    )
}
