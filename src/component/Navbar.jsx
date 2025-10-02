import React from 'react'
import { useState , useEffect } from 'react'
import { FiSearch } from "react-icons/fi";



const Navbar = ({city , setCity}) => {
  
  const [weatherDetails, setWeatherDetails] = useState(null)

  const handleChange = (e)=> {
          setCity(e.target.value)
         }

        
  return (
    <>
    <div className='w-full h-15  flex justify-between p-5 border-b border-white'>
    <div className='flex  gap-3 items-center '>
        <img className='h-7 rounded-md' src="https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/26/52/d2/2652d2b0-6816-1a35-ac4c-9207593a9acf/weather-0-0-1x_U007epad-0-1-0-85-220.png/434x0w.webp" alt="" />
        <h1 className='text-2xl text-white font-semibold'>Skymet Weather</h1>
    </div>
    <div className='flex items-center gap-5'>
     
         <input className='border-transparent border-gray bg-[#17232D]  w-60 h-10 text-white rounded-lg p-3 ' type="text" placeholder=' Search Location ' value={city} 
         onChange={handleChange}
         />
          {/* <FiSearch className="absolute top-17 " /> */}

           <div className='w-8 h-8 bg-blue-500 rounded-full overflow-hidden '>
      <img className='w-full h-full object-cover ' src="https://images.unsplash.com/photo-1678557856807-7ae6ff6893d1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Ym95fGVufDB8fDB8fHww" alt="" />
      </div>
    </div>
    </div>
    

    </>
  )
}

export default Navbar



