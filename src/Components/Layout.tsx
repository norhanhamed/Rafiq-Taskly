import Sidebar from './Sidebar'
import Navbar from './Navbar';
import { Outlet } from 'react-router';
export default function Layout() {
  return (
    <>
      <div className='h-full flex'> 
          <Sidebar />
          <div className='grow flex flex-col '>
            <Navbar />
            <main className=" min-h-0  grow overflow-y-auto bg-[var(--Background-Default-109)] relative ">
              <Outlet/>
            </main>
          </div>
        </div>

 

    </>
  );
}
