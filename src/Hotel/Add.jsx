import { useState } from "react";
import axios from "axios";

export function Add() {

  const [form, setForm] = useState({
    name: "",
    cuisine: "",
    city: "",
    pincode: "",
    rating: "",
    phoneNumber: ""
  });

  // input change handler
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // submit handler
  const handleSubmit = async () => {
    const data = {
      name: form.name,
      cuisine: form.cuisine,
      location: {
        city: form.city,
        pincode: form.pincode
      },
      rating: form.rating,
      phoneNumber: form.phoneNumber
    };

    try {
      const res = await axios.post(
        "http://localhost:3000/hotels/add",
        data
      );
      alert("Hotel added successfully ✅");
      console.log(res.data);
    } catch (err) {
      alert(err, "Error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg">

        <h2 className="text-2xl font-bold text-center mb-6">
          Add Hotel
        </h2>

        <div className="space-y-3">

          <input
            type="text"
            name="name"
            placeholder="Hotel Name"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <select
            name="cuisine"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="">Select Cuisine</option>
            <option>Indian</option>
            <option>Chinese</option>
            <option>Italian</option>
            <option>Mexican</option>
          </select>

          <input
            type="text"
            name="city"
            placeholder="City"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="number"
            name="rating"
            placeholder="Rating (0-5)"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700"
          >
            Add Hotel
          </button>

        </div>
      </div>
    </div>
  );
}
