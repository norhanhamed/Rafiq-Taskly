import Cookies from '../../Utils/cookies'
import { useState } from 'react'
import type { ProjectsFormValues } from './ProjectSchema'
import { useNavigate, useParams } from 'react-router'
import toast from 'react-hot-toast'
import ProjectForm from './ProjectForm'



export default function Details() {


  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()



  //add API project function
  const { id } = useParams()

  async function addProject(data: ProjectsFormValues) {
    const accessToken = Cookies.get('access_token')

    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/projects?id=eq.${id}`,
      {
        method: 'PATCH',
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
      throw new Error(result.msg || 'Failed to update project')
    }
    console.log(result)

  }


  // onSubmit
  const onSubmit = async (data: ProjectsFormValues) => {
  setIsLoading(true)

  try {
    await addProject(data)
    toast.success('Project updated successfully')
  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : 'Failed to update project'
    )
  } finally {
    setIsLoading(false)
  }
}


  return (
    <>

      <ProjectForm
        title="Edit Project"
        sub_title="Edit Project"
        submitLabel="Edit Project"
        isLoading={isLoading}
        error={error}
        onSubmit={onSubmit}
        onCancel={() => navigate(`/edit/${id}`)}
      />



    </>
  )
}
