import type { ProjectsFormValues } from '../Pages/Projects/ProjectSchema';
import Cookies from '../Utils/cookies'



import { createContext  } from "react";

export const ProjectsContext = createContext();

export default function ProjectsProvider({ children }) {



    //add project function
    async function addProject(data: ProjectsFormValues ) {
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



    return (
        <ProjectsContext.Provider value={{ addProject }}>
            {children}
        </ProjectsContext.Provider>
    )

}



