import Sidebar from './Sidebar'
import Navbar from './Navbar';
import { Outlet } from 'react-router';
export default function Layout() {
  return (
    <>
      <div className='flex h-screen overflow-hidden'> 
          <Sidebar />
          <div className='grow flex flex-col min-w-0 '>
            <Navbar />
        <main className="relative min-h-0 grow overflow-y-auto bg-[var(--Background-Default-109)]">
              <Outlet/>
            </main>
          </div>
        </div>

 

    </>
  );
}
