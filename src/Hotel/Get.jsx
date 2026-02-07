import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

export function Get() {
  const [hotels, setHotels] = useState([])
const navigate =useNavigate()
  useEffect(() => {
    const getHotel = async () => {
      try {
        const res = await axios.get("http://localhost:3000/hotels/all")
        setHotels(res.data.data)
      } catch (err) {
        console.log(err)
      }
    }
    getHotel()
  }, [])
const deleteHotel = async (id) => {


  try {
    await axios.delete(`http://localhost:3000/hotels/del/${id}`)
    navigate("/all")   // ✅ Delete page
  } catch (err) {
    console.log(err)
  }
}

  return (
    <>
      <h1 className="text-3xl font-bold text-center my-8 text-gray-800">
         All Hotels
      </h1>

      <div className=" px-6">
        <table className="w-full  border-collapse shadow-lg rounded-lg ">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="p-4">#</th>
              <th className="p-4">Name</th>
              <th className="p-4">Cuisine</th>
              <th className="p-4">City</th>
              <th className="p-4">Pincode</th>
              <th className="p-4">Rating</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Update</th>
              <th className="p-4">Delete</th>
            </tr>
          </thead>

          <tbody>
            {hotels.map((item, index) => (
              <tr
                key={item._id}
                className="text-center border-b hover:bg-gray-100 transition"
              >
                <td className="p-3">{index + 1}</td>
                <td className="p-3 font-medium">{item.name}</td>
                <td className="p-3">{item.cuisine}</td>
                <td className="p-3">{item.location.city}</td>
                <td className="p-3">{item.location.pincode}</td>
                <td className="p-3">
                  <span className="p-3">
                     {item.rating}
                  </span>
                </td>
                <td className="p-3">{item.phoneNumber}</td>
               <td> <button className="border-2 bg-green-700 p-3" onClick={()=>navigate(`/update/${item._id}`, { state: item })}>Edit</button></td>
               <td><button className="border-2 bg-red-600 p-2"  onClick={() => deleteHotel(item._id)} >Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
