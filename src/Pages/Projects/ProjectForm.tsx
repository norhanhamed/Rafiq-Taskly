
import {
    ProjectSchema,
    type ProjectsFormValues,
} from './ProjectSchema'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { useEffect } from 'react'

import ArrowIcon from '../../assets/icons/ArrowIcon.svg?react'
import ProjectFormIcon from '../../assets/icons/projectFormIcon.svg?react'

type ProjectFormProps = {
    title: string;
    sub_title: string;
    submitLabel: string;
    isLoading: boolean;
    error: string;
    initialValues?: ProjectsFormValues | null;
    onCancel: () => void;
};

export default function ProjectForm({
    title,
    sub_title,
    submitLabel,
    isLoading,
    error,
    initialValues,
    onSubmit,
    onCancel,
}: ProjectFormProps) {

    const errorStyle = 'mt-1 text-xs text-red-500'

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ProjectsFormValues>({
        resolver: zodResolver(ProjectSchema),
        defaultValues: initialValues ?? {
            name: '',
            description: '',
        },
    })

    // Update form values when project data arrives (Edit mode)
    useEffect(() => {
        if (initialValues) {
            reset(initialValues)
        }
    }, [initialValues, reset])

    return (
        <div className="flex flex-col min-h-0">

            {/* Page Header */}
            <div className="flex flex-col pt-8 pl-8 justify-between">
                <div className="flex gap-2">
                    <h3 className="capitalize text-label-meduim text-[var(--Palette-Color-008)]">
                        projects
                    </h3>

                    <ArrowIcon />

                    <h3 className="capitalize text-label-meduim text-[var(--Primary-Default)]">
                        {title}
                    </h3>
                </div>

                <div className="pt-4">
                    <h1 className="text-heading-h1 text-[var(--Primary-Default)]">
                        {title}
                    </h1>
                </div>
            </div>

            {/* Form Container */}
            <div className="bl7 absolute top-[136px] left-1/2 -translate-x-1/2 flex items-center justify-center w-[calc(100%-64px)] max-w-[672px]">

                <div className="flex flex-col items-center w-full self-center bg-[var(--Background-Default)] rounded-2 px-4">

                    {/* Form Header */}
                    <div className="flex w-full gap-4 border border-b-[1px] border-[var(--Palette-Color-003)] p-[32px_32px_40px_32px]">

                        <div>
                            <ProjectFormIcon className="rounded-[4px]" />
                        </div>

                        <div>
                            <p className="text-heading-h2 text-[var(--Primary-Default)]">
                                {sub_title}
                            </p>

                            <p className="text-body-medium-2 text-[var(--Palette-Color-012)]">
                                Define the scope and foundational details of your project.
                            </p>
                        </div>

                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="w-full flex flex-col items-center justify-center gap-8 p-8 rounded-[8px] border border-[var(--Palette-Color-021)] bg-[var(--Background-Default)] shadow-[0px_1px_2px_0px]"
                    >

                        {/* Name */}
                        <div className="flex flex-col gap-2 w-full">

                            <label htmlFor="name" className="text-caption text-[#4F5F7B]">
                                Project TITLE <span className="text-red-500">*</span>
                            </label>

                            <input
                                id="name"
                                type="text"
                                placeholder="Tasks Management project"
                                className="text-body-large text-[var(--Primary-Default)] rounded-[8px] p-[12px_16px] bg-[var(--Palette-Color-002)]"
                                {...register('name')}
                            />

                            {errors.name && (
                                <p className={errorStyle}>
                                    {errors.name.message}
                                </p>
                            )}

                        </div>

                        {/* Description */}
                        <div className="flex flex-col gap-2 w-full">

                            <label htmlFor="desc" className="text-caption text-[#4F5F7B]">
                                Description
                            </label>

                            <textarea
                                id="desc"
                                rows={5}
                                className="resize-none rounded-[8px] p-[12px_16px] bg-[var(--Palette-Color-002)]"
                                {...register('description')}
                                placeholder="Provide a high-level overview of the project's architectural objectives and key milestones..."
                            />

                            {errors.description && (
                                <p className={errorStyle}>
                                    {errors.description.message}
                                </p>
                            )}

                        </div>

                        {/* Buttons */}
                        <div className="flex w-full justify-between items-center pt-4">

                            <button
                                type="button"
                                onClick={onCancel}
                                className="rounded-[4px] p-[12px_24px] text-[var(--Palette-Color-012)] text-body-medium3"
                            >
                                Back
                            </button>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="rounded-[4px] p-[12px_32px] text-body-medium3 cursor-pointer bg-[linear-gradient(#003D9B,#0052CC)] text-[var(--Background-Default)] disabled:opacity-50"
                            >
                                {isLoading ? 'Saving...' : submitLabel}
                            </button>

                        </div>

                        {error && (
                            <p className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </p>
                        )}

                    </form>

                </div>
            </div>
        </div>
    )
}
