
import { useEffect, useState, useRef } from "react";
import Cookies from "../../Utils/cookies";
import ProjectCard from "../../Components/ProjectCard";
import { useNavigate } from "react-router";
import Download from '../../assets/projectCardIcon/Download.svg?react';
import ProjectSkeleton from "./ProjectSkeleton";
import EmptyProjects from "./EmptyProjects";

export default function Projects() {

  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const navigate = useNavigate();

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 5;
  const [visibleProjects, setVisibleProjects] = useState(5);
  const lastProjectIndex = currentPage * projectsPerPage;
  const firstProjectIndex = lastProjectIndex - projectsPerPage;

  const currentProjects = projects.slice(
    firstProjectIndex,
    lastProjectIndex
  );

  const mobileProjects = projects.slice(0, visibleProjects);
  const observerRef = useRef(null);
  const totalPages = Math.ceil(projects.length / projectsPerPage);

  // GetAllProjects API fun
  async function GetAllProjects() {
    try {
      const access_token = Cookies.get('access_token');

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/rpc/get_projects`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            Authorization: `Bearer ${access_token}`
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch projects');
      }

      const data = await response.json();
      setProjects(data);

    } catch (error) {
      console.error(error);

    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
  GetAllProjects();
}, []);
useEffect(() => {
  if (isLoading || projects.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    if (
      entries[0].isIntersecting &&
      visibleProjects < projects.length
    ) {
      setVisibleProjects((prev) =>
        Math.min(prev + 5, projects.length)
      );
    }
  });

  if (observerRef.current) {
    observer.observe(observerRef.current);
  }

  return () => observer.disconnect();

}, [isLoading, projects.length, visibleProjects]);

return (
    <>
   
    {isLoading ? (

      // LOADING
      <div className="flex flex-col gap-10 p-[32px]">
        <div className="flex justify-between pr-0">
          <div className="flex flex-col gap-1">
            <h2 className="text-heading-h1 text-[var(--Primary-Default)]">
              Projects
            </h2>
            <p className="text-body-large text-[var(--Palette-Color-001)]">
              Manage and curate your projects
            </p>
          </div>

          <div className="bg-[var(--Palette-Color-017)] rounded-[12px] w-[209px] h-[40px]"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px]">
          {Array.from({ length: projectsPerPage }).map((_, index) => (
            <ProjectSkeleton key={index} />
          ))}
        </div>
      </div>

    ) : projects.length === 0 ? (

      // EMPTY PROJECTS
      <EmptyProjects />

    ) : (

      // PROJECTS CONTENT
      <div className="flex flex-col gap-10 p-[32px]">

          <div className="flex justify-between pr-0">
            <div className="flex flex-col gap-1">
              <h2 className="text-heading-h1 text-[var(--Primary-Default)]">
                Projects
              </h2>
              <p className="text-body-large text [var(--Palette-Color-001)]">
                Manage and curate your projects
              </p>
            </div>

            <div>
              <button
                onClick={() => navigate('/projects/add')}
                className="fixed bottom-6 right-6 z-50 flex gap-2 items-center justify-center rounded-[12px] lg:rounded-[2px] w-[56px] h-[56px] lg:w-auto lg:h-auto cursor-pointer text-label-large text-[var(--Background-Default)] bg-[linear-gradient(#003D9B,#0052CC)] p-[12px_24px] lg:static"
              >
                <span className="lg:hidden">+</span>
                <span className="hidden lg:inline">
                  Create New Project
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px]">

   {/* Desktop Projects */}
<div className="hidden lg:contents">
  {currentProjects.map((project) => (
    <ProjectCard
      key={project.id}
      projectInfo={project}
    />
  ))}
</div>

{/* Mobile Projects */}
<div className="lg:hidden contents">
  {mobileProjects.map((project) => (
    <ProjectCard
      key={project.id}
      projectInfo={project}
    />
  ))}
</div>

<div
  ref={observerRef}
  className="lg:hidden col-span-full h-2"
></div>

            {/* Add project Card */}
            <div className="hidden lg:flex  cursor-pointer flex flex-col items-center justify-center p-6 rounded-2 border-[2px] border-dashed border-[var(--Palette-Color-021)] bg-[var(--Background-Default)]">
              <div className="flex flex-col gap-4 items-center justify-center">
                <Download onClick={() => navigate('/projects/add')} />
                <p className="text-body-medium3 text-[var(--Palette-Color-001)]">
                  ADD PROJECT
                </p>
              </div>
            </div>

          </div>

          {/* PAGINATION */}
          <div className="hidden lg:flex justify-center items-center gap-4">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>

        </div>
    )}

  
    </>
  );
}
