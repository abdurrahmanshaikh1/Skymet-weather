import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Navbar from './component/navbar'
import Cloud from './component/Cloud'
import CloudDetails from './component/CloudDetails'
import DayForecast from './component/DayForecast'

const App = () => {
  const [city, setCity] = useState("Delhi")
  const [weatherDetails, setWeatherDetails] = useState(null)
  const API_KEY = "c0ac0109612f41d2991cde777fc7e352"

  const fetchHandler = async () => {
    if (!city) return;
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )
      console.log("Weather Data:", res.data)
      setWeatherDetails(res.data)
    } catch (error) {
      console.error("Fetching error:", error)
    }
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchHandler()
    }, 1000)
    return () => clearTimeout(timeout)
  }, [city])

  return (
    <div className='flex flex-col gap-2 w-full min-h-screen bg-[#101C22] p-2'>
      <Navbar city={city} setCity={setCity} />

      {weatherDetails && (
        <div className='flex flex-col gap-5'>
          <Cloud user={weatherDetails} />

          <div className='flex flex-col md:flex-row justify-between gap-5'>
            <CloudDetails user={weatherDetails} />
            <DayForecast city={city} />
          </div>
        </div>
      )}
    </div>
  )
}

export default App
