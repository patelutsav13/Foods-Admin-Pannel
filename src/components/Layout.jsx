import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

const Layout = () => {
  return (
    <div className="flex min-h-screen bg-orange-100 from-slate-100 to-slate-200">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-12">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
