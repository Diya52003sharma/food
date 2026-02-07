import axios from "axios"
import { useLocation, useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"

export function Update() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state } = useLocation()

  // ✅ Safe initial state
  const [hotel, setHotel] = useState({
    name: "",
    location: {
      city: "",
      pincode: ""
    },
    rating: "",
    phoneNumber: ""
  })

  // ✅ If state exists (coming from previous page), use it
  useEffect(() => {
    if (state) {
      setHotel(state)
    } else {
      // 🔥 If page refresh or direct URL → fetch from backend
      axios
        .get(`http://localhost:3000/hotels/${id}`)
        .then((res) => setHotel(res.data))
        .catch(() => alert("Failed to load hotel data"))
    }
  }, [id, state])

  // ✅ Update API call
  const updateHotel = async () => {
    try {
      await axios.put(`http://localhost:3000/hotels/${id}`, hotel)
      navigate("/all")
    } catch (err) {
      alert("Update failed",err)
    }
  }

  return (
    <div className="w-1/2 mx-auto mt-8 p-4 border rounded">
      <h2 className="text-xl font-bold mb-4">Update Hotel</h2>

      {/* Hotel Name */}
      <input
        className="border p-2 w-full mb-2"
        placeholder="Hotel Name"
        value={hotel.name}
        onChange={(e) =>
          setHotel({ ...hotel, name: e.target.value })
        }
      />

      {/* City */}
      <input
        className="border p-2 w-full mb-2"
        placeholder="City"
        value={hotel.location.city}
        onChange={(e) =>
          setHotel({
            ...hotel,
            location: {
              ...hotel.location,
              city: e.target.value
            }
          })
        }
      />

      {/* Pincode */}
      <input
        className="border p-2 w-full mb-2"
        placeholder="Pincode"
        value={hotel.location.pincode}
        onChange={(e) =>
          setHotel({
            ...hotel,
            location: {
              ...hotel.location,
              pincode: e.target.value
            }
          })
        }
      />

      {/* Rating */}
      <input
        className="border p-2 w-full mb-2"
        placeholder="Rating"
        value={hotel.rating}
        onChange={(e) =>
          setHotel({ ...hotel, rating: e.target.value })
        }
      />

      {/* Phone Number */}
      <input
        className="border p-2 w-full mb-4"
        placeholder="Phone Number"
        value={hotel.phoneNumber}
        onChange={(e) =>
          setHotel({ ...hotel, phoneNumber: e.target.value })
        }
      />

      <button
        onClick={updateHotel}
        className="bg-green-600 text-white px-4 py-2 w-full"
      >
        Update
      </button>
    </div>
  )
}
