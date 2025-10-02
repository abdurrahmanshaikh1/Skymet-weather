import React from 'react'
import { WiThermometer, WiBarometer, WiDaySunny, WiSunrise, WiSunset } from "react-icons/wi";
import { AiOutlineEye } from "react-icons/ai";


    
const CloudDetails = ({ user }) => {
  // Helper to convert UNIX timestamp to local time
  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <>
    <div className='w-full p-3 gap-2 mt-8'>
    <div className='w-[60%] bg-[#101C22] rounded-md shadow-lg p-3 '>
        <h1 className='text-white font-semibold mb-2'>Today's Details</h1>
        <div className='flex justify-between'>

        <div className='w-50 h-20 p-3 text-center flex '>
            <WiThermometer className='text-blue-500 mt-[8px] ' size={28} />
            <div className='flex flex-col mt-[-5px]'>
            <h2 className='text-zinc-400'>Humidity</h2>
            <h4 className='text-white text-center font-semibold'>{user.main.humidity}%</h4>
            </div>
        </div>

         <div className='w-50 h-20 p-3 text-center flex gap-2 '>
            <WiSunset className='text-blue-500 mt-[8px] ' size={25} />
            <div className='flex flex-col mt-[-5px]'>
            <h2 className='text-zinc-400'>Pressure</h2>
            <h4 className='text-white text-center font-semibold'>{user.main.pressure}hPa</h4>
            </div>
        </div>

         <div className='w-50 h-20 p-3 text-center flex gap-2 '>
            <AiOutlineEye className='text-blue-500 mt-[8px] ' size={22} />
            <div className='flex flex-col mt-[-5px]'>
            <h2 className='text-zinc-400'>Visibility</h2>
            <h4 className='text-white text-center font-semibold'>{user.visibility / 1000} km</h4>
            </div>
        </div>

         <div className='w-50 h-20 p-3 text-center flex gap-2'>
            <WiDaySunny className='text-blue-500 mt-[8px] ' size={22} />
            <div className='flex flex-col mt-[-5px]'>
            <h2 className='text-zinc-400'>Wind Speed</h2>
            <h4 className='text-white text-center font-semibold'>{user.wind.speed} m/s</h4>
            </div>
        </div>

        </div>
       <hr className="border-white my-2" />


    <div className='flex justify-between'>
    <div className='w-30 h-20 p-3 text-center ml-20 '>
            <h2 className='text-zinc-400 '>Sunrise</h2>
            <h4 className='text-white text-center font-semibold'>{formatTime(user.sys.sunrise)}</h4>
        </div>

        <div className='w-30 h-20 p-3 text-center  mr-20'>
            <h2 className='text-zinc-400'>Sunset</h2>
            <h4 className='text-white text-center font-semibold'>{formatTime(user.sys.sunset)}</h4>
        </div>
        </div>

    </div>
    </div>
    </>
  )
}

export default CloudDetails




// import React from "react";
// import { WiThermometer, WiBarometer, WiDaySunny, WiSunrise, WiSunset } from "react-icons/wi";
// import { AiOutlineEye } from "react-icons/ai";

// export default function WeatherDetails() {
//   return (
//     <div className="grid grid-cols-2 gap-4 p-4 bg-gray-900 text-white rounded-xl">
//       <div className="flex items-center gap-2">
//         <WiThermometer size={28} /> <span>Dew Point: 18°C</span>
//       </div>
//       <div className="flex items-center gap-2">
//         <WiBarometer size={28} /> <span>Pressure: 1012 hPa</span>
//       </div>
//       <div className="flex items-center gap-2">
//         <AiOutlineEye size={28} /> <span>Visibility: 10 km</span>
//       </div>
//       <div className="flex items-center gap-2">
//         <WiDaySunny size={28} /> <span>UV Index: 6 (Moderate)</span>
//       </div>
//       <div className="flex items-center gap-2">
//         <WiSunrise size={28} /> <span>Sunrise: 6:30 AM</span>
//       </div>
//       <div className="flex items-center gap-2">
//         <WiSunset size={28} /> <span>Sunset: 8:00 PM</span>
//       </div>
//     </div>
//   );
// }