
import Cookies from '../../Utils/cookies'
import { useState } from 'react'
import type { ProjectsFormValues } from './ProjectSchema'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import ProjectForm from './ProjectForm'

// Add project API
async function addProject(data: ProjectsFormValues) {
    const accessToken = Cookies.get('access_token')

    const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/projects`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
                name: data.name,
                description: data.description,
            }),
        }
    )

    const result = await response.json().catch(() => null)

    if (!response.ok) {
        throw new Error(result?.message || 'Failed to create project')
    }

    return result
}

export default function Add() {

    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const navigate = useNavigate()

    // onSubmit
    const onSubmit = async (data: ProjectsFormValues) => {
        setIsLoading(true)
        setError('')

        try {
            await addProject(data)

            toast.success('Project created successfully')
            navigate('/projects')

        } catch (error) {

            setError(
                error instanceof Error
                    ? error.message
                    : 'Failed to add new project'
            )

        } finally {
            setIsLoading(false)
        }
    }

    return (
        <ProjectForm
            title="Add New Project"
            sub_title="Initialize New Project"
            submitLabel="Create Project"
            isLoading={isLoading}
            error={error}
            onSubmit={onSubmit}
            onCancel={() => navigate('/projects')}
        />
    )
}
