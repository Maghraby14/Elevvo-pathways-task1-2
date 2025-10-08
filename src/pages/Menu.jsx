import React from 'react'
import { foodItems } from '../data';
function Menu() {
  return (
    <div className="flex-1 flex flex-row items-start flex-wrap text-white bg-black/50 transition-all h-screen">
    {
        foodItems.map((item)=>(
            <div key={item.id} className="bg-white/10 backdrop-blur-md p-4 rounded-2xl shadow-lg m-4">
                <img src={item.image} alt={item.name} className=" object-cover rounded-md mb-4" width={100} />
                <h2 className="text-xl font-bold mb-2 text-yellow-400">{item.name}</h2>
                
                <p className="font-semibold">Price: ${item.price}</p>

            </div>
        ))
    }
        
    </div>
  )
}

export default Menu;