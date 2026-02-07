import axios from "axios"
import { useState } from "react"

export function Food()
{
    const[form,setForm]=useState(
        {
            name:"",
            cuisine:"",
            price:""
        }
    )
    const handle=(e)=>
    {
        e.preventDefault()
        setForm({...form,[e.target.name]:e.target.value})
    }
    const submit=async()=>
    {
        const data={
            name:form.name,
            cuisine:form.cuisine,
            price:form.price
        }
        console.log("sending data",data);
        
        try{
            const res=await axios.post("http://localhost:3000/foods/add",data)
            {
                console.log(res.data);
                
            }
        }
        catch(err)
        {
            console.log(err);
            
        }
    }
    return(
        <>
        <div className="min-h-screen bg-slate-400 flex justify-center items-center">
            <div className="shadow-lg max-w-lg bg-white p-8">
                <h1 className="text-2xl font-bold text-black">ADD FOOD</h1>
                
                <div className="space-y-3">
                    <input type="text" name="name" placeholder="FoodItem" className="w-full border rounded p-2"
                    onChange={handle} />
                    <select type="cuisine" name="cuisine" placeholder="cusine" className="w-full border rounded p-2"
                    onChange={handle} >
                        <option value="">SELECT CUISINE</option>
                        <option >Snacks</option>
                        <option >Bevegers</option>
                        <option >Desert</option>
                        <option >Meal</option>
                        </select>
                    <input type="price" name="price" placeholder="price" className="w-full border rounded p-2" 
                    onChange={handle}/>
                </div>
                <div className="flex justify-center items-center mt-3">
                    <button onClick={submit} className="bg-orange-500 p-2 w-full">ADD</button>
                </div>
            </div>
        </div>
        </>
    )
}