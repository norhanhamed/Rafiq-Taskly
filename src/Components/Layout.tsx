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
            <main className=" grow overflow-y-auto">
              <Outlet/>
            </main>
          </div>
        </div>

 

    </>
  );
}
