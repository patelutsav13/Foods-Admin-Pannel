import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Sidebar = () => {
  const { logout } = useAuth()

  return (
    <div className="w-72 lg:w-100 bg-black border-r border-gray-200 px-6 py-8 flex flex-col justify-between shadow-xl">
      <div>
        <div className="mt-5 flex">        
            <img src="https://th.bing.com/th/id/OIP.KTBE8iD-I_iCNuAhBO2awAHaE8?w=233&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
                alt="Logo"
                className="w-28 h-28 lg:w-32 lg:h-32 rounded-full object-cover shadow-xl border-4 border-blue-500 hover:border-orange-500 shadow-white"
            />  
            <h1 className="text-3xl lg:text-6xl font-bold text-orange-500 mb-10 mt-10">
                Cappsra <h1 className="text-3xl lg:text-4xl font-bold text-white mt-5 ml-2">Foods Court</h1>
            </h1>
        </div>
        <nav>
          <ul className="space-y-6 text-lg lg:text-xl">
            <li>
              <Link
                to="/"
                className="flex items-center gap-3 text-white bg-orange-500 hover:text-orange-500 hover:bg-white border-2 border-orange-500 px-4 py-3 rounded-lg transition font-semibold text-3xl"
              >
                📊 Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/add-food"
                className="flex items-center gap-3 text-white bg-orange-500 hover:text-orange-500 hover:bg-white border-2 border-orange-500 px-4 py-3 rounded-lg transition font-semibold text-3xl"
              >
                ➕ Add Food
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <button
        onClick={logout}
        className="flex items-center gap-3 text-white bg-orange-500 hover:text-orange-500 hover:bg-white border-2 border-orange-500 px-4 py-3 mb-95 rounded-lg transition font-bold justify-center text-3xl"
      >
        Logout
      </button>
    </div>
  )
}

export default Sidebar
