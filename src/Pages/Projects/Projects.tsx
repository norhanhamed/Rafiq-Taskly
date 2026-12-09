import { useContext } from 'react'
import { ProjectsContext } from '../../Context/Project.Context'
import {
    loginSchema,
    type LoginFormValues,
} from '../../Auth/LoginSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'


export default function Projects() {

    const { addProject } = useContext(ProjectsContext )
    console.log(addProject )
 // zodResolver
    const { register, handleSubmit, formState: { errors }, } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    })

    return(
      <>
      </>
    )
}