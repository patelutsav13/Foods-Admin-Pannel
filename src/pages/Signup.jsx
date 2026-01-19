
// import { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'

// const Signup = () => {
//   const [name, setName] = useState('')
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const { login } = useAuth()
//   const navigate = useNavigate()

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     let users = JSON.parse(localStorage.getItem('users')) || []

//     if (users.find((u) => u.email === email)) {
//       alert('Email already exists')
//       return
//     }

//     const newUser = { name, email, password }
//     users.push(newUser)
//     localStorage.setItem('users', JSON.stringify(users))

//     login(newUser)
//     navigate('/', { replace: true })
//   }

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-100 to-indigo-200 px-4">
//       <div className="bg-white p-10 rounded-2xl shadow-2xl max-w-md hover:border-[4px] hover:border-orange-500 transition">

//         <h2 className="text-4xl font-bold mb-8 text-center text-orange-500">
//           Create Account
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-6 mt-5">

//           {/* FULL NAME */}
//           <div>
//             <label className="block text-blue-800 mb-2 text-lg font-bold">
//               Full Name
//             </label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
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
//             Sign Up
//           </button>
//         </form>

//         <p className="mt-6 text-center text-lg">
//           Already have an account?{' '}
//           <Link to="/login" className="text-blue-600 font-medium hover:underline">
//             Login
//           </Link>
//         </p>
//       </div>
//     </div>
//   )
// }

// export default Signup


import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Signup = () => {
  const [name, setName] = useState('')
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
      users = [];
    }

    if (users.find((u) => u.email === email)) {
      alert('Email already exists')
      return
    }

    const newUser = { name, email, password }
    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    login(newUser)
    navigate('/', { replace: true })
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-100 to-indigo-200 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-2xl max-w-md hover:border-[4px] hover:border-orange-500 transition">

        <h2 className="text-4xl font-bold mb-8 text-center text-orange-500">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 mt-5">

          {/* FULL NAME */}
          <div>
            <label className="block text-blue-800 mb-2 text-lg font-bold">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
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
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-lg">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup