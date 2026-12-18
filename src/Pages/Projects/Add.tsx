import Cookies from '../../Utils/cookies'
import { useState } from 'react'
import {
    ProjectSchema,
    type ProjectsFormValues,
} from './ProjectSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import ArrowIcon from '../../assets/icons/ArrowIcon.svg?react'
import ProjectFormIcon from '../../assets/icons/projectFormIcon.svg?react'


//add project function
async function addProject(data: ProjectsFormValues) {
    const accessToken = Cookies.get('access_token')

    const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/projects`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
                Authorization: `Bearer ${accessToken}`
            },

            body: JSON.stringify({
                name: data.name,
                description: data.description,
            }),
        }
    )
    const result = await response.json();
    console.log(result)

    if (!result.response) {
        throw new Error(result.msg)
    }
    console.log(result)

}


export default function Add() {

    // zodResolver
    const { register, handleSubmit, formState: { errors }, } = useForm<ProjectsFormValues>({
        resolver: zodResolver(ProjectSchema),
    })


    const errorStyle = 'mt-1 text-xs text-red-500'
    const [isLoading, setIsLoading] = useState(false)
    const [Error, setError] = useState("")
    const navigate = useNavigate()

    // onSubmit
    const onSubmit = async (data: ProjectsFormValues) => {
        setIsLoading(true)

        try {
            const result = await addProject(data)
            console.log('Login successful:', result)
            toast.success('Project created successfully')
            navigate('/projects')
        } catch (error) {
            setError(error)

        } finally {
            setIsLoading(false)
        }
    }


    return (
        <>
            <div className="flex flex-col min-h-0 ">
                <div className=' flex flex-col pt-8 pl-8 justify-between'>
                    <div className=' flex gap-2'>
                        <h3 className='capitalize text-label-meduim  text-[var(--Palette-Color-008)]'>projects</h3>
                        <ArrowIcon />
                        <h3 className='capitalize text-label-meduim text-[var(--Primary-Default)]'>add new project</h3>
                    </div>
                    <div className="pt-4">
                        <h1 className='text-heading-h1 text-[var(--Primary-Default)]'>Add New Project</h1>
                    </div>
                </div>

                <div className="bl7 absolute top-[136px] left-1/2 -translate-x-1/2 flex items-center justify-center w-[calc(100%-64px)] max-w-[672px]">
                    <div className=' flex flex-col items-center w-full self-center bg-[var(--Background-Default)] rounded-2 px-4 '>

                        <div className="flex w-full gap-4 border border-b-[1px]  border-[var(--Palette-Color-003)] p-[32px_32px_40px_32px]">
                            <div>
                                <ProjectFormIcon className="rounded-[4px] p-3" />
                            </div>
                            <div>
                                <p className='text-heading-h2 text-[var(--Primary-Default)]'>Initialize New Project</p>
                                <p className='text-body-medium-2 text-[var(--Palette-Color-012)]'>Define the scope and foundational details of your project.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)}
                            className="w-full  flex flex-col items-center justify-center gap-8 p-8 rounded-[8px] border border-[1px] border-[var( --Palette-Color-021)] bg-[var(--Background-Default)]shadow-[0px_1px_2px_0px] ">
                            {/* Name */}
                            <div className="flex flex-col gap-2 w-full" >
                                <label htmlFor="name" className=" text-caption text-[#4F5F7B]">Project TITLE  <span className='text-red-500'> *</span></label>

                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Tasks Management project"
                                    className=' text-body-large text-[var(--Primary-Default)] rounded-[8px] p-[12px_16px_12px_16px] bg-[var(--Palette-Color-002)]  '
                                    {...register('name')}
                                />

                                {errors.name && (
                                    <p className={errorStyle}>
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>
                            {/*description*/}
                            <div className='flex flex-col gap-2 w-full'>
                                <label htmlFor="desc" className='text-caption text-[#4F5F7B]'> Description</label>

                                <textarea
                                    id="desc"
                                    rows={5}
                                    className=' resize-none rounded-[8px] p-[12px_16px] bg-[var(--Palette-Color-002)]'
                                    {...register("description")}
                                    placeholder="Provide a high-level overview of the project's architectural objectives and key milestones..."
                                ></textarea>
                                {errors.description && (
                                    <p className={errorStyle}> {errors.description.message} </p>
                                )}
                            </div>
                            {/* Submit */}
                            <div className='flex  w-full justify-between items-center pt-4'>
                                <button onClick={() => navigate('/projects')}
                                    className='rounded-[4px] p-[12px_24px_12px_24px] text-[var(--Palette-Color-012)] text-body-medium3'>Back</button>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="rounded-[4px] p-[12px_32px_12px_32px] text-body-medium3 cursor-pointer bg-[linear-gradient(#003D9B,#0052CC)] text-[var(--Background-Default)]  "
                                >
                                    {isLoading ? 'Creating...' : 'Create Project'}
                                </button>
                            </div>
                            {Error && (<p className="rounded-md bg-red-50 p-3 text-sm text-red-600">Failed To Add New Project, Try Again Later </p>)}

                        </form>

                    </div>

                </div>
            </div>
        </>
    )
}
