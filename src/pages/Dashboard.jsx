// import { useEffect, useState } from 'react'

// const Dashboard = () => {
//   const [foods, setFoods] = useState([])

//   useEffect(() => {
//     const storedFoods = JSON.parse(localStorage.getItem('foods')) || []
//     setFoods(storedFoods)
//   }, [])

//   const uniqueCategories = new Set(
//     foods.map((f) => f.category.toLowerCase())
//   ).size

//   return (
//     <div className="max-w-7xl mx-auto">

//       <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-orange-600">
//         Dashboard
//       </h1>

//       <p className="text-gray-600 text-lg lg:text-xl mb-10">
//         Monitor all foods, track additions and analyze performance.
//       </p>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
//         <div className="bg-sky-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:border-[3px] hover:border-orange-500 transition flex items-center">
//           <div className="bg-sky-200 p-4 rounded-xl mr-6 text-3xl">
//             📊
//           </div>
//           <div>
//             <h3 className="text-sky-700 text-lg lg:text-xl font-medium">
//               Total Categories
//             </h3>
//             <h2 className="text-3xl lg:text-4xl font-bold text-sky-900">
//               {uniqueCategories}
//             </h2>
//           </div>
//         </div>
//       </div>

//       <h2 className="text-2xl lg:text-3xl font-bold text-orange-600 mb-6">
//         Recent Foods
//       </h2>

//       <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-sky-200">
//         <table className="w-full text-lg">
//           <thead className="bg-sky-100 text-sky-800">
//             <tr>
//               <th className="p-5 text-left">Category</th>
//               <th className="p-5 text-left">Food Name</th>
//               <th className="p-5 text-left">Price</th>
//             </tr>
//           </thead>
//           <tbody>
//             {foods.length === 0 ? (
//               <tr>
//                 <td colSpan="3" className="p-6 text-center text-gray-500">
//                   No foods added yet
//                 </td>
//               </tr>
//             ) : (
//               foods.map((food) => (
//                 <tr
//                   key={food.id}
//                   className="border-t border-sky-200 hover:bg-sky-50 transition"
//                 >
//                   <td className="p-5">{food.category}</td>
//                   <td className="p-5 font-medium">{food.name}</td>
//                   <td className="p-5 font-bold text-sky-700">
//                     ₹{food.price}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }

// export default Dashboard


import { useEffect, useState } from 'react'

const Dashboard = () => {
  const [foods, setFoods] = useState([])

  useEffect(() => {
    try {
      const storedFoods = localStorage.getItem('foods');
      setFoods(storedFoods ? JSON.parse(storedFoods) : []);
    } catch (err) {
      setFoods([]);
    }
  }, [])

  const uniqueCategories = new Set(
    foods.map((f) => f.category.toLowerCase())
  ).size

  return (
    <div className="max-w-7xl mx-auto">

      <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-orange-600">
        Dashboard
      </h1>

      <p className="text-gray-600 text-lg lg:text-xl mb-10">
        Monitor all foods, track additions and analyze performance.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
        <div className="bg-sky-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:border-[3px] hover:border-orange-500 transition flex items-center">
          <div className="bg-sky-200 p-4 rounded-xl mr-6 text-3xl">
            📊
          </div>
          <div>
            <h3 className="text-sky-700 text-lg lg:text-xl font-medium">
              Total Categories
            </h3>
            <h2 className="text-3xl lg:text-4xl font-bold text-sky-900">
              {uniqueCategories}
            </h2>
          </div>
        </div>
      </div>

      <h2 className="text-2xl lg:text-3xl font-bold text-orange-600 mb-6">
        Recent Foods
      </h2>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-sky-200">
        <table className="w-full text-lg">
          <thead className="bg-sky-100 text-sky-800">
            <tr>
              <th className="p-5 text-left">Category</th>
              <th className="p-5 text-left">Food Name</th>
              <th className="p-5 text-left">Price</th>
            </tr>
          </thead>
          <tbody>
            {foods.length === 0 ? (
              <tr>
                <td colSpan="3" className="p-6 text-center text-gray-500">
                  No foods added yet
                </td>
              </tr>
            ) : (
              foods.map((food) => (
                <tr
                  key={food.id}
                  className="border-t border-sky-200 hover:bg-sky-50 transition"
                >
                  <td className="p-5">{food.category}</td>
                  <td className="p-5 font-medium">{food.name}</td>
                  <td className="p-5 font-bold text-sky-700">
                    ₹{food.price}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard