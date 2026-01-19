


// import { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'

// const Login = () => {
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const { login } = useAuth()
//   const navigate = useNavigate()

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     const users = JSON.parse(localStorage.getItem('users')) || []
//     const user = users.find((u) => u.email === email && u.password === password)

//     if (user) {
//       login(user)
//       navigate('/', { replace: true })
//     } else {
//       alert('Invalid email or password')
//     }
//   }

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-100 to-indigo-200 px-4">
//       <div className="bg-white p-10 rounded-2xl shadow-2xl max-w-md hover:border-[4px] hover:border-orange-500 transition">
        
//         <h2 className="text-4xl font-bold mb-8 text-center text-orange-500">
//           Login to Cappsra
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-6 mt-5">

//           {/* EMAIL */}
//           <div>
//             <label className="block text-blue-800 mb-2 text-lg font-bold">
//               Email
//             </label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="
//                 w-94 p-4 text-lg
//                 border-[3px] border-black
//                 rounded-xl
//                 transition
//                 hover:border-orange-500
//                 focus:outline-none
//               "
//               required
//             />
//           </div>

//           {/* PASSWORD */}
//           <div>
//             <label className="block text-blue-800 mb-2 text-lg font-bold">
//               Password
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="
//                 w-94 p-4 text-lg
//                 border-[3px] border-black
//                 rounded-xl
//                 transition
//                 hover:border-orange-500
//                 focus:outline-none
//               "
//               required
//             />
//           </div>

//           {/* BUTTON */}
//           <button
//             type="submit"
//             className="
//               w-full bg-blue-600 text-white
//               py-4 text-xl
//               rounded-xl
//               shadow-lg
//               hover:bg-blue-700
//               hover:shadow-xl
//               transition
//             "
//           >
//             Login
//           </button>
//         </form>

//         <p className="mt-6 text-center text-lg">
//           Don't have an account?{' '}
//           <Link to="/signup" className="text-blue-600 font-medium hover:underline">
//             Sign up
//           </Link>
//         </p>
//       </div>
//     </div>
//   )
// }

// export default Login


import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    
    let users = [];
    try {
      const storedUsers = localStorage.getItem('users');
      users = storedUsers ? JSON.parse(storedUsers) : [];
    } catch (err) {
      console.error("Error reading users", err);
      users = [];
    }

    const user = users.find((u) => u.email === email && u.password === password)

    if (user) {
      login(user)
      navigate('/', { replace: true })
    } else {
      alert('Invalid email or password')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-100 to-indigo-200 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-2xl max-w-md hover:border-[4px] hover:border-orange-500 transition">
        
        <h2 className="text-4xl font-bold mb-8 text-center text-orange-500">
          Login to Cappsra
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 mt-5">

          {/* EMAIL */}
          <div>
            <label className="block text-blue-800 mb-2 text-lg font-bold">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-94 p-4 text-lg
                border-[3px] border-black
                rounded-xl
                transition
                hover:border-orange-500
                focus:outline-none
              "
              required
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-blue-800 mb-2 text-lg font-bold">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-94 p-4 text-lg
                border-[3px] border-black
                rounded-xl
                transition
                hover:border-orange-500
                focus:outline-none
              "
              required
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="
              w-full bg-blue-600 text-white
              py-4 text-xl
              rounded-xl
              shadow-lg
              hover:bg-blue-700
              hover:shadow-xl
              transition
            "
          >
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-lg">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-600 font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login