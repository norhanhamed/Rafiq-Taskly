import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import Cookies from '../../Utils/cookies';
import User from '../../assets/icons/User.svg?react'
import Search from '../../assets/icons/Search.svg?react'
import Calender from '../../assets/icons/Calender.svg?react'
import ArrowIcon from '../../assets/icons/ArrowIcon.svg?react'
import EmptyEpics from './EmptyEpics';
import EpicsSkeleton from './EpicsSkeleton';
import EpicsError from './EpicsError';

type Epic = {
  id: string;
  project_id: string;
  title: string;
  created_at: string;
  description: string | null;
  created_by: string;
};

export default function Epics() {
  const navigate = useNavigate()
  const [epics, setEpics] = useState<Epic[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isError, setIsError] = useState(false);

  const { projectId } = useParams();

 async function GetAllEpics(search = '') {
  setIsLoading(true);
  setIsError(false);

  try {
    const access_token = Cookies.get('access_token');

    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/epics?project_id=eq.${projectId}&title=ilike.*${search}*&limit=9&offset=0`,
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

  } catch (error) {
    console.error(error);
    setIsError(true);

  } finally {
    setIsLoading(false);
  }
}

 useEffect(() => {
  GetAllEpics(searchQuery);
}, [searchQuery, projectId]);
  return (
    <>

 {isLoading ? (
      <EpicsSkeleton />
    ) : isError ? (
      <EpicsError onRetry={() => GetAllEpics(searchQuery)} />
    ) : epics.length === 0 ? (
      <EmptyEpics />
    ) : (

      <div className="flex flex-col gap-10 p-8">

        <div className='flex justify-between '>
          <div className='flex flex-col justify-between gap-4' >

            <div className=' hidden md:flex justify-between items-center gap-2' >
              <span className='text-[var(--Palette-Color-008)] text-label-meduim2 '>PROJECTS</span>
              <ArrowIcon />
              <span className='text-[var(--Palette-Color-008)] text-label-meduim2 '>Rafiq</span>
              <ArrowIcon />
              <span className='text-[var(--Primary-Default)] text-label-meduim2 '>EPICS</span>

            </div>
            <div className='hidden md:block text-heading-h1 text-[var(--Primary-Default)]'>Projects Epics</div>
          </div>
          <div className=" flex gap-8">
            <div className='flex items-center rounded-[2px] p-[6px_12px] bg-[var(--Palette-Color-002)]'>
              <button
                type="button"
                onClick={() => setSearchQuery(searchTerm)}
                className="cursor-pointer"
              >
                <Search />
              </button>

              <input
                type="text"
                placeholder="Search epics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="p-[9px_12px_10px] outline-0 border-0 min-w-[300px] text-body-medium-2"
              />
            </div>
            <button
              onClick={() => navigate(`/projects/${projectId}/addEpics`)}
              className='rounded-[4px] p-[12px_24px] flex gap-2 items-center bg-linear-to-br from-[#003D9B] to-[#0052CC] 
  cursor-pointer text-label-large text-[var(--Background-Default)]
  max-md:fixed max-md:bottom-6 max-md:right-6 max-md:z-50 max-md:size-14  max-md:p-0 max-md:justify-center'
            >
              <span> + </span>
              <span className="max-md:hidden">Add Epic</span>
            </button>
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

      </div>
       )
    }
    </>
   
  );
}