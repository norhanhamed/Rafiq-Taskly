import { useEffect, useState } from 'react';
import { useParams,Link } from 'react-router';
import Cookies from '../../Utils/cookies';
import User from '../../assets/icons/User.svg?react'

import Calender from '../../assets/icons/Calender.svg?react'

type Epic = {
  id: string;
  project_id: string;
  title: string;
  created_at: string;
  description: string | null;
  created_by: string;
};

export default function Epics() {

  const [epics, setEpics] = useState<Epic[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { projectId } = useParams();

  async function GetAllEpics() {
    try {
      const access_token = Cookies.get('access_token');

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/epics?project_id=eq.${projectId}&limit=9&offset=0`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            Authorization: `Bearer ${access_token}`,
            Prefer: 'count=exact'
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch epics');
      }

      const data = await response.json();
      setEpics(data);
      console.log(data);

    } catch (error) {
      console.error(error);

    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    GetAllEpics();
  }, []);

  return (
    <>

<div className="mb-6">
  {/* Breadcrumb */}
  <div className="flex items-center gap-2 mb-3 text-caption2">
    <span className="text-[var(--Palette-Color-011)]">PROJECTS</span>
    <span className="text-[var(--Palette-Color-011)]">&gt;</span>
    <span className="text-[var(--Palette-Color-011)]">Rafiq</span>
    <span className="text-[var(--Palette-Color-011)]">&gt;</span>
    <span className="text-[var(--Primary-Default)] font-semibold">EPICS</span>
  </div>

  {/* Page Header */}
  <div className="flex flex-wrap items-center justify-between gap-4">
    <h1 className="text-heading-h1 text-[var(--Primary-Default)]">
      Project Epics
    </h1>

    <div className="flex items-center gap-6">
      {/* Search */}
      <div className="flex items-center gap-2 w-full sm:w-[228px] h-9 px-3 rounded-[2px] bg-[var(--Palette-Color-018)]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[var(--Palette-Color-011)] shrink-0"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="text"
          placeholder="Search epics..."
          className="w-full bg-transparent outline-none text-caption2"
        />
      </div>

      {/* New Epic */}
      <Link
        to={`/projects/${projectId}/addEpics`}
        className="flex items-center justify-center gap-2 h-9 px-4 rounded-[4px] bg-[var(--Primary-Default)] text-white text-body-medium3 whitespace-nowrap"
      >
        <span className="text-lg">+</span>
        New Epic
      </Link>
    </div>
  </div>
</div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {epics.map((epic) => (
          <div key={epic.id} className="flex flex-col justify-between rounded-[8px] border-l-4 border-l-[var(--Primary-Default)] shadow-[0_1px_2px_0_#0000000D]  p-4 bg-[var(--Background-Default)]  ">
            <div>
              <div className='pb-4'>
                <h4 className='w-fit p-[4px_10px] rounded-[2px] text-micro text-[var(--Primary-Default)] bg-[var(--Palette-Color-018)] '>{epic.title}</h4>
              </div>
              <div className='pb-3'>
                <h3 className='text-heading-h3  text-[var(--Primary-Default)]' >{epic.description}</h3>
              </div>
              <div className='flex flex-col gap-6'>
                <div className=' flex justify-between gap-3'>
                  <div className='rounded-[12px] p-[10px_8px_10.5px] text-body-medium3 text-[var(--Background-Default)] bg-[var(--Primary-Default)]' >
                    {epic.created_by.slice(0, 2).toUpperCase()} </div>
                  <div className="flex-1 flex flex-col ">
                    <span>Assignee</span>
                    <h3 className=' text-body-medium3 text-body-small text-[var(--Primary-Default)]'>{epic.created_by}</h3>
                  </div>
                </div>
                <div className='flex justify-between border-t-[1px] border-t-[var(--Palette-Color-003)] pt-4 '>
                  <div className="flex gap-2 ">
                    <User />
                    <p className='text-[#434654CC] text-caption2 '>Created by: <span>{epic.created_by}</span></p>
                  </div>
                  <div className="flex gap-2 ">
                    <Calender />
                    <p className='text-caption2 text-[var(--Palette-Color-011)]'>{new Date(epic.created_at).toLocaleDateString('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric'
})}</p>
                  </div>

                </div>
              </div>
            </div>

          </div>
        ))}
      </div>
    </>
  );
}