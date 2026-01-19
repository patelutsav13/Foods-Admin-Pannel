// import { useEffect, useState } from 'react'
// import { useAuth } from '../context/AuthContext'

// const AddFood = () => {
//   const [name, setName] = useState('')
//   const [category, setCategory] = useState('')
//   const [price, setPrice] = useState('')
//   const [image, setImage] = useState(null)
//   const [foods, setFoods] = useState([])
//   const [successMessage, setSuccessMessage] = useState('')
//   const [error, setError] = useState('')

//   const { currentUser } = useAuth()

//   useEffect(() => {
//     const storedFoods = JSON.parse(localStorage.getItem('foods')) || []
//     setFoods(storedFoods)
//   }, [])

//   const handleImageChange = (e) => {
//     const file = e.target.files[0]
//     if (!file) return

//     const reader = new FileReader()
//     reader.onloadend = () => setImage(reader.result)
//     reader.readAsDataURL(file)
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()

//     if (!name.trim() || !category.trim() || !price || price <= 0) {
//       setError('Please fill all fields correctly')
//       return
//     }

//     const existingCategory = foods.find(
//       (f) => f.category.toLowerCase() === category.trim().toLowerCase()
//     )

// //     if (existingCategory) {
// //       alert('This category already exists. Please add a new category.')
// //       return
// //     }

//     const newFood = {
//       id: foods.length + 1,
//       userName: currentUser?.name || 'Unknown',
//       name: name.trim(),
//       category: category.trim(),
//       price: Number(price),
//       image,
//       createdAt: new Date().toISOString()
//     }

//     const updatedFoods = [...foods, newFood]
//     localStorage.setItem('foods', JSON.stringify(updatedFoods))
//     setFoods(updatedFoods)

//     setSuccessMessage('Food added successfully!')
//     setError('')
//     setName('')
//     setCategory('')
//     setPrice('')
//     setImage(null)
//   }

//   return (
//     <div className="max-w-7xl mx-auto py-10 px-4">

//       <h1 className="text-4xl lg:text-5xl font-bold text-orange-600 mb-4">
//         Add New Food Item
//       </h1>

//       <p className="text-gray-600 text-lg lg:text-xl mb-10">
//         Add new food and manage categories dynamically.
//       </p>

//       {successMessage && (
//         <div className="mb-6 p-4 bg-green-100 border border-green-400 rounded-xl">
//           {successMessage}
//         </div>
//       )}
//       {error && (
//         <div className="mb-6 p-4 bg-red-100 border border-red-400 rounded-xl">
//           {error}
//         </div>
//       )}

//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-10 rounded-2xl shadow-xl hover:border-[3px] hover:border-orange-500 transition mb-16 space-y-8"
//       >

//         <label className="cursor-pointer">
//           <div className="w-50 h-50 mb-10 border-2 border-dashed rounded-xl flex items-center justify-center hover:bg-gray-50 transition">
//             {image ? (
//               <img src={image} className="w-80 h-80 object-cover rounded-xl" />
//             ) : (
//               <span className="text-black text-2xl font-bold">Upload Image</span>
//             )}
//           </div>
//           <input type="file" className="hidden" onChange={handleImageChange} />
//         </label>

//         {/* INPUTS */}
//         <input
//           type="text"
//           placeholder="Food Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="w-full p-4 text-lg border-[3px] border-black rounded-xl hover:border-orange-500 transition"
//         />

//         <input
//           type="text"
//           placeholder="Category"
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           className="w-full p-4 text-lg border-[3px] border-black rounded-xl hover:border-orange-500 transition"
//         />

//         <input
//           type="number"
//           placeholder="Price"
//           value={price}
//           onChange={(e) => setPrice(e.target.value)}
//           className="w-full p-4 text-lg border-[3px] border-black rounded-xl hover:border-orange-500 transition"
//         />

//         <button className="w-full bg-blue-600 text-white py-4 text-xl rounded-xl shadow-lg hover:bg-blue-700 transition">
//           Add Food
//         </button>
//       </form>

//       {/* CARDS */}
//       <h2 className="text-3xl lg:text-4xl font-bold text-orange-600 mb-8">
//         Added Foods
//       </h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {foods.map((food) => (
//           <div
//             key={food.id}
//             className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:border-[3px] hover:border-orange-500 transition overflow-hidden"
//           >
//             {food.image && (
//               <img
//                 src={food.image}
//                 className="w-full h-48 object-cover hover:brightness-110 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.7)] transition"
//               />
//             )}
//             <div className="p-6">
//               <h3 className="text-xl lg:text-2xl font-bold">{food.name}</h3>
//               <p className="text-gray-500">{food.category}</p>
//               <p className="text-lg lg:text-xl font-bold text-blue-600 mt-3">
//                 ₹{food.price}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default AddFood

// // import { useEffect, useState } from 'react'
// // import { useAuth } from '../context/AuthContext'

// // const AddFood = () => {
// //   const [name, setName] = useState('')
// //   const [category, setCategory] = useState('')
// //   const [price, setPrice] = useState('')
// //   const [image, setImage] = useState(null)
// //   const [foods, setFoods] = useState([])
// //   const [successMessage, setSuccessMessage] = useState('')
// //   const [error, setError] = useState('')

// //   const { currentUser } = useAuth()

// //   useEffect(() => {
// //     try {
// //       const storedFoods = localStorage.getItem('foods');
// //       setFoods(storedFoods ? JSON.parse(storedFoods) : []);
// //     } catch (err) {
// //       console.error("Error loading foods, resetting storage", err);
// //       setFoods([]);
// //       localStorage.removeItem('foods'); // Clear bad data automatically
// //     }
// //   }, [])

// //   const handleImageChange = (e) => {
// //     const file = e.target.files[0]
// //     if (!file) return

// //     const reader = new FileReader()
// //     reader.onloadend = () => setImage(reader.result)
// //     reader.readAsDataURL(file)
// //   }

// //   const handleSubmit = (e) => {
// //     e.preventDefault()

// //     if (!name.trim() || !category.trim() || !price || price <= 0) {
// //       setError('Please fill all fields correctly')
// //       return
// //     }

// //     const existingCategory = foods.find(
// //       (f) => f.category.toLowerCase() === category.trim().toLowerCase()
// //     )

// //     // if (existingCategory) {
// //     //   alert('This category already exists. Please add a new category.')
// //     //   return
// //     // }

// //     const newFood = {
// //       id: foods.length + 1,
// //       userName: currentUser?.name || 'Unknown',
// //       name: name.trim(),
// //       category: category.trim(),
// //       price: Number(price),
// //       image,
// //       createdAt: new Date().toISOString()
// //     }

// //     const updatedFoods = [...foods, newFood]
// //     localStorage.setItem('foods', JSON.stringify(updatedFoods))
// //     setFoods(updatedFoods)

// //     setSuccessMessage('Food added successfully!')
// //     setError('')
// //     setName('')
// //     setCategory('')
// //     setPrice('')
// //     setImage(null)
// //   }

// //   return (
// //     <div className="max-w-7xl mx-auto py-10 px-4">

// //       <h1 className="text-4xl lg:text-5xl font-bold text-orange-600 mb-4">
// //         Add New Food Item
// //       </h1>

// //       <p className="text-gray-600 text-lg lg:text-xl mb-10">
// //         Add new food and manage categories dynamically.
// //       </p>

// //       {successMessage && (
// //         <div className="mb-6 p-4 bg-green-100 border border-green-400 rounded-xl">
// //           {successMessage}
// //         </div>
// //       )}
// //       {error && (
// //         <div className="mb-6 p-4 bg-red-100 border border-red-400 rounded-xl">
// //           {error}
// //         </div>
// //       )}

// //       <form
// //         onSubmit={handleSubmit}
// //         className="bg-white p-10 rounded-2xl shadow-xl hover:border-[3px] hover:border-orange-500 transition mb-16 space-y-8"
// //       >

// //         <label className="cursor-pointer">
// //           <div className="w-50 h-50 mb-10 border-2 border-dashed rounded-xl flex items-center justify-center hover:bg-gray-50 transition">
// //             {image ? (
// //               <img src={image} className="w-80 h-80 object-cover rounded-xl" />
// //             ) : (
// //               <span className="text-black text-2xl font-bold">Upload Image</span>
// //             )}
// //           </div>
// //           <input type="file" className="hidden" onChange={handleImageChange} />
// //         </label>

// //         {/* INPUTS */}
// //         <input
// //           type="text"
// //           placeholder="Food Name"
// //           value={name}
// //           onChange={(e) => setName(e.target.value)}
// //           className="w-full p-4 text-lg border-[3px] border-black rounded-xl hover:border-orange-500 transition"
// //         />

// //         <input
// //           type="text"
// //           placeholder="Category"
// //           value={category}
// //           onChange={(e) => setCategory(e.target.value)}
// //           className="w-full p-4 text-lg border-[3px] border-black rounded-xl hover:border-orange-500 transition"
// //         />

// //         <input
// //           type="number"
// //           placeholder="Price"
// //           value={price}
// //           onChange={(e) => setPrice(e.target.value)}
// //           className="w-full p-4 text-lg border-[3px] border-black rounded-xl hover:border-orange-500 transition"
// //         />

// //         <button className="w-full bg-blue-600 text-white py-4 text-xl rounded-xl shadow-lg hover:bg-blue-700 transition">
// //           Add Food
// //         </button>
// //       </form>

// //       {/* CARDS */}
// //       <h2 className="text-3xl lg:text-4xl font-bold text-orange-600 mb-8">
// //         Added Foods
// //       </h2>

// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
// //         {foods.map((food) => (
// //           <div
// //             key={food.id}
// //             className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:border-[3px] hover:border-orange-500 transition overflow-hidden"
// //           >
// //             {food.image && (
// //               <img
// //                 src={food.image}
// //                 className="w-full h-48 object-cover hover:brightness-110 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.7)] transition"
// //               />
// //             )}
// //             <div className="p-6">
// //               <h3 className="text-xl lg:text-2xl font-bold">{food.name}</h3>
// //               <p className="text-gray-500">{food.category}</p>
// //               <p className="text-lg lg:text-xl font-bold text-blue-600 mt-3">
// //                 ₹{food.price}
// //               </p>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   )
// // }

// // export default AddFood



import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

const AddFood = () => {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [price, setPrice] = useState('')
  const [image, setImage] = useState(null)
  const [foods, setFoods] = useState([])
  const [successMessage, setSuccessMessage] = useState('')
  const [error, setError] = useState('')

  const { currentUser } = useAuth()

  useEffect(() => {
    try {
      const storedFoods = localStorage.getItem('foods')
      setFoods(storedFoods ? JSON.parse(storedFoods) : [])
    } catch (err) {
      console.error("Error loading foods", err)
      setFoods([])
    }
  }, [])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // CHECK IMAGE SIZE: Limit to 500KB to save LocalStorage space
    if (file.size > 5000000) {
      alert("Image is too big! Please use an image smaller than 500KB.")
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => setImage(reader.result)
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Button Clicked!") // Debugging check

    // 1. Validation
    if (!name.trim() || !category.trim() || !price || price <= 0) {
      setError('Please fill all fields correctly')
      return
    }

    // 2. Create Object
    const newFood = {
      id: Date.now(),
      userName: currentUser?.name || 'Unknown',
      name: name.trim(),
      category: category.trim(),
      price: Number(price),
      image,
      createdAt: new Date().toISOString()
    }

    // 3. Try to Save (Handle Storage Full Error)
    try {
      const updatedFoods = [...foods, newFood]
      localStorage.setItem('foods', JSON.stringify(updatedFoods))
      setFoods(updatedFoods)
      
      // Success
      setSuccessMessage('Food added successfully!')
      setError('')
      setName('')
      setCategory('')
      setPrice('')
      setImage(null)
      
    } catch (err) {
      // THIS CATCHES THE "NO RESPONSE" ERROR
      console.error("Save failed:", err)
      if (err.name === 'QuotaExceededError' || err.toString().includes('exceeded')) {
        setError('Storage Full! The images are too big. Delete some items or use smaller images.')
      } else {
        setError('Error saving food. Check console.')
      }
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">

      <h1 className="text-4xl lg:text-5xl font-bold text-orange-600 mb-4">
        Add New Food Item
      </h1>

      <p className="text-gray-600 text-lg lg:text-xl mb-10">
        Add new food and manage categories dynamically.
      </p>

      {successMessage && (
        <div className="mb-6 p-4 bg-green-100 border border-green-400 rounded-xl text-green-700 font-bold">
          {successMessage}
        </div>
      )}
      
      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 rounded-xl text-red-700 font-bold">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-2xl shadow-xl hover:border-[3px] hover:border-orange-500 transition mb-16 space-y-8"
      >

        <label className="cursor-pointer">
          <div className="w-50 h-50 mb-10 border-2 border-dashed rounded-xl flex items-center justify-center hover:bg-gray-50 transition">
            {image ? (
              <img src={image} className="w-80 h-80 object-cover rounded-xl" />
            ) : (
              <span className="text-black text-2xl font-bold">Upload Image</span>
            )}
          </div>
          <input type="file" className="hidden" onChange={handleImageChange} />
        </label>

        <input
          type="text"
          placeholder="Food Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-4 text-lg border-[3px] border-black rounded-xl hover:border-orange-500 transition"
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-4 text-lg border-[3px] border-black rounded-xl hover:border-orange-500 transition"
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full p-4 text-lg border-[3px] border-black rounded-xl hover:border-orange-500 transition"
        />

        <button className="w-full bg-blue-600 text-white py-4 text-xl rounded-xl shadow-lg hover:bg-blue-700 transition">
          Add Food
        </button>
      </form>

      {/* CARDS */}
      <h2 className="text-3xl lg:text-4xl font-bold text-orange-600 mb-8">
        Added Foods
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {foods.map((food) => (
          <div
            key={food.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:border-[3px] hover:border-orange-500 transition overflow-hidden"
          >
            {food.image && (
              <img
                src={food.image}
                className="w-full h-48 object-cover hover:brightness-110 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.7)] transition"
              />
            )}
            <div className="p-6">
              <h3 className="text-xl lg:text-2xl font-bold">{food.name}</h3>
              <p className="text-gray-500">{food.category}</p>
              <p className="text-lg lg:text-xl font-bold text-blue-600 mt-3">
                ₹{food.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AddFood