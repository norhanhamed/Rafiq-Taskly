import Empty from '../../assets/icons/Empty.svg?react'
type Props ={ onRetry : ()=> void}
export default function EpicsError({ onRetry }: Props) {
    return (
        <>
            <div className='flex h-full  items-center justify-center'>
                <div className='flex flex-col  items-center justify-center gap-4'>
                    <Empty className='rounded-[12px]' />
                    <div className='w-[224px] h-[28px] text-heading-h3 text-[var(--Primary-Default)] '>Something went wrong</div>
                    <div className='w-[307.5px] h-[72px] text-body-large text-[var(--Palette-Color-001)]'>
                        We're having trouble retrieving your
                        projects right now. Please try
                        again in a moment.
                    </div>
                    <button onClick={onRetry}
                     className='rounded-[2px] p-[10px_42px]  bg-[var(--Primary-Default)] text-[var(--Background-Default)] bg-[var(--Primary-Default)] text-label-large '>
                        Retry Connection
                    </button>
                </div>
            </div>

        </>
    )
}
