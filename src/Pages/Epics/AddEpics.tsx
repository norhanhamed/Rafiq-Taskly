
import ArrowIcon from '../../assets/icons/ArrowIcon.svg?react'
import { useNavigate, useParams } from 'react-router'
import {
    EpicSchema,
    type EpicFormValues,
} from './EpicSchema'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { useState } from 'react'
import toast from 'react-hot-toast'
import Cookies from '../../Utils/cookies'


//epic API function 

async function addEpic(data: EpicFormValues, projectId: string) {
    const accessToken = Cookies.get('access_token')

    const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/epics`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
                title: data.title,
                description: data.description || null,
                assignee_id: data.assignee_id || null,
                project_id: projectId,
                deadline: data.deadline || null,
            }),
        }
    )

    const result = await response.json().catch(() => null)

    if (!response.ok) {
        throw new Error(result?.message || 'Failed to create epic')
    }

    return result
}


export default function AddEpics() {
    const errorStyle = 'mt-1 text-xs text-red-500'

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<EpicFormValues>({
        resolver: zodResolver(EpicSchema),
        defaultValues: {
            title: '',
            description: '',
            assignee_id: '',
            deadline: '',
        },
    })

    const description = watch('description') || ''

    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const navigate = useNavigate()
    const { projectId } = useParams()

    //onSubmit
    const onSubmit: SubmitHandler<EpicFormValues> = async (data) => {
        setIsLoading(true)
        setError('')

        try {
            if (!projectId) {
                throw new Error('Project ID is missing')
            }

            await addEpic(data, projectId)

            toast.success('Epic created successfully')
            navigate(`/projects/${projectId}/epics`)

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            } else {
                setError('Something went wrong')
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            <div className='p-[75px_64px] max-md:p-4'>
                <div className='p-[10_6] flex flex-col gap-[32px] max-md:gap-6'>

                    <div className='flex gap-[8px] max-md:hidden'>
                        <p className='text-label-meduim2 text-[var(--Palette-Color-008)]'>Projects</p>
                        <span><ArrowIcon /></span>

                        <p className='text-label-meduim2 text-[var(--Palette-Color-008)]'>Project Alpha</p>
                        <span><ArrowIcon /></span>

                        <p className='text-label-meduim2 text-[var(--Palette-Color-008)]'>Epics</p>
                        <span><ArrowIcon /></span>

                        <p className='text-label-meduim2 text-[var(--Primary-Default)]'>New Epic</p>
                    </div>

                    <div className='flex flex-col gap-[8px]'>
                        <h2 className='text-body-display-meduim text-[var(--Primary-Default)]'>Create New Epic</h2>

                        <p className='text-body-large max-w-[512px] max-md:max-w-full text-[var(--Palette-Color-001)]'>
                            Define a major project phase or high-level milestone to group
                            related tasks and track architectural progress.
                        </p>
                    </div>

                    <div className='rounded-[8px] border border-[var(--Palette-Color-016)] shadow-[0_24px_48px_-12px_#041B3C0F] pt-2 pb-4'>

                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="p-[32px] max-md:p-4 flex flex-col gap-[32px] max-md:gap-6"
                        >

                            {/* Title && Input*/}
                            <div className="grid grid-cols-[1fr_3fr] max-md:grid-cols-1 grid-rows-1 gap-6 max-md:gap-2">

                                {/* Title */}
                                <div className="col-start-1 col-span-1">
                                    <label htmlFor="title" className="text-caption text-[#434654]">
                                        TITLE <span className="text-[#BA1A1A]">*</span>
                                    </label>
                                </div>

                                {/* Input */}
                                <div className="col-start-2 max-md:col-start-1 col-span-1 min-w-0">
                                    <input
                                        type="text"
                                        id="title"
                                        {...register('title')}
                                        placeholder="e.g. Structural Foundation Phase"
                                        className="w-full rounded-[4px] p-[14px_16px] text-body-large text-[var(--Palette-Color-028)] bg-[var(--Palette-Color-002)]"
                                    />

                                    {errors.title && (
                                        <p className={errorStyle}>
                                            {errors.title.message}
                                        </p>
                                    )}
                                </div>

                            </div>

                            {/* Description && Textarea*/}
                            <div className="grid grid-cols-[1fr_3fr] max-md:grid-cols-1 grid-rows-1 gap-6 max-md:gap-2">

                                {/* Description */}
                                <div className="col-start-1 col-span-1">
                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="description" className="text-caption text-[#434654]">
                                            Description
                                        </label>

                                        <span className="text-caption text-[var(--Palette-Color-008)]">
                                            Optional
                                        </span>
                                    </div>
                                </div>

                                {/* Textarea */}
                                <div className="col-start-2 max-md:col-start-1 col-span-1 min-w-0">
                                    <textarea
                                        id="description"
                                        maxLength={500}
                                        {...register('description')}
                                        placeholder="Describe the scope and objectives of this epic..."
                                        className="w-full min-h-[120px] rounded-[4px] p-[12px_16px] text-body-large text-[var(--Palette-Color-028)] bg-[var(--Palette-Color-002)] resize-none"
                                    />

                                    {errors.description && (
                                        <p className={errorStyle}>
                                            {errors.description.message}
                                        </p>
                                    )}
                                </div>

                            </div>

                            {/* Assignee select && Deadline*/}
                            <div className='flex p-8 gap-8 max-md:flex-col max-md:p-0 max-md:gap-6'>

                                {/* Assignee select */}
                                <div className='flex flex-col gap-4 w-1/2 max-md:w-full'>
                                    <label
                                        htmlFor="assignee"
                                        className='text-caption text-[var(--Palette-Color-001)]'
                                    >
                                        Assignee
                                    </label>

                                    <select
                                        id="assignee"
                                        {...register('assignee_id')}
                                        className='rounded-[4px] h-[48px] bg-[var(--Palette-Color-002)] text-body-large text-[var(--Primary-Default)]'
                                    >
                                        <option value="">Select a member...</option>
                                    </select>
                                </div>

                                {/* Deadline */}
                                <div className="flex flex-col gap-4 w-1/2 max-md:w-full">
                                    <label htmlFor="deadline" className="text-caption text-[var(--Palette-Color-001)]">
                                        Deadline
                                    </label>

                                    <input
                                        type="date"
                                        id="deadline"
                                        {...register('deadline')}
                                        className="rounded-[4px] h-[48px] px-4 bg-[var(--Palette-Color-002)] text-body-large text-[var(--Primary-Default)]"
                                    />

                                    {errors.deadline && (
                                        <p className={errorStyle}>
                                            {errors.deadline.message}
                                        </p>
                                    )}
                                </div>

                            </div>

                            {/* submit buttons */}
                            <div className='flex gap-4 justify-end border-t-[1px] pt-8 border-[var(--Palette-Color-016 )] max-md:flex-col-reverse max-md:gap-2'>

                                <button
                                    type="button"
                                    onClick={() => navigate(`/project/${projectId}/epics`)}
                                    className='p-[12px_32px] text-[var(--Palette-Color-012)] text-body-medium3 max-md:w-full'
                                >
                                    Cancel
                                </button>

                                <button
                                    type='submit'
                                    disabled={isLoading}
                                    className='cursor-pointer p-[12px_40px] rounded-[4px] bg-linear-to-r from-[#003D9B] to-[#0052CC] text-body-medium3 text-[var(--Background-Default)] max-md:w-full'
                                >
                                    {isLoading ? 'Creating...' : 'Create Epic'}
                                </button>

                            </div>

                            {error && (
                                <p className="text-sm text-red-500">
                                    {error}
                                </p>
                            )}

                        </form>
                    </div>

                </div>
            </div>
        </>
    )
}
