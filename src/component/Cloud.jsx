import React from 'react'

const Cloud = ({ user }) => {
   const weatherImages = {
    Clear: "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=800&q=80",
    Clouds: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=800&q=80",
    Rain: "https://images.unsplash.com/photo-1591552265137-99c59d9f4927?auto=format&fit=crop&w=800&q=80",
    Snow: "https://images.unsplash.com/photo-1608889175123-d9192e4691ce?auto=format&fit=crop&w=800&q=80",
    Thunderstorm: "https://images.unsplash.com/photo-1552697439-d2a5941dcee0?auto=format&fit=crop&w=800&q=80",
    Mist: "https://images.unsplash.com/photo-1668312439568-80d3244641a3?auto=format&fit=crop&w=800&q=80",
    Drizzle: "https://images.unsplash.com/photo-1719839627524-a697b1923d4f?auto=format&fit=crop&w=800&q=80",
    Fog: "https://images.unsplash.com/photo-1505483531331-fc3cf89fd382?auto=format&fit=crop&w=800&q=80"
};


   const currentWeather = user.weather[0].main;
const imageUrl = weatherImages[currentWeather] || weatherImages["Clear"];


    return (
        <div className=''>
            <div className='w-[100%] h-63 rounded-md overflow-hidden shadow-lg'>
                <img className='w-full' src={imageUrl} alt={currentWeather} />
            </div>

            <div className='flex justify-between'>
                <div className='absolute top-40 p-5 '>
                    <h2 className='text-6xl text-white font-bold'>
                        {Math.round(user.main.temp)}°
                    </h2>
                    <h3 className='text-2xl text-white '>
                        {user.weather[0].description}
                    </h3>
                    <h5 className='text-2xl text-white '>
                        {user.name}, <span>{user.sys.country}</span>
                    </h5>

                    <div className='ml-330 mt-[-7%]'>
                        <h2 className='text-zinc-500 text-4xl mb-2'>Feels Like</h2>
                        <h4 className='text-white text-center text-2xl font-semibold'>
                            {user.main.feels_like}°C
                        </h4>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cloud
