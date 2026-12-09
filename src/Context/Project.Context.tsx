import Cookies from '../Utils/cookies'



import { createContext, useContext } from "react";

export const ProjectsContext = createContext();

export default function ProjectsProvider({ children }) {



    //add project function
    async function addProject(data: LoginFormValues) {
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
        if (!result.response) {
            throw new Error(result.msg)
        }

    }



    return (
        <ProjectsContext.Provider value={{ addProject }}>
            {children}
        </ProjectsContext.Provider>
    )

}



