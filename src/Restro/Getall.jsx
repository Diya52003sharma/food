import axios from "axios"
import { useEffect, useState } from "react"

export function Getall()
{
    const [food,setFoods]=useState([])
    useEffect(()=>
    {
        const getFood=async()=>
        {
            try{
                const res=await axios.get("http://localhost:3000/foods/all")
                console.log(res);
                setFoods(res.data.data);                
            }
            catch
            {
                console.log("errr")
            }
        }
        getFood();
    },[])
    
    return(
        <>
        <div className="p-2">
            <thead>FOOD ITEMS</thead>
            <thead>
            <tr>
            <th>#</th>
            <th>Name</th>
            <th>Cuisine</th>
            <th>Price</th>
           </tr>
            </thead> 
            <tbody>
                {food.map((item,index)=>
                (
                    <tr key={item._id}>
                        <td>{index+1}</td>
                        <td>{item.name}</td>
                        <td>{item.cuisine}</td>
                        <td>{item.price}</td>
                        
                    </tr>
                ))}
            </tbody>
        </div>
        </>
    )
}