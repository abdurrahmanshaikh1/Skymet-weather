import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DayForecast = ({ city }) => {
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    if (!city) return;

    const fetchForecast = async () => {
      try {
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=c0ac0109612f41d2991cde777fc7e352&units=metric`
        );

        const days = {};

        res.data.list.forEach((item) => {
          const date = new Date(item.dt * 1000);
          const day = date.toLocaleDateString('en-US', { weekday: 'short' });

          if (!days[day]) {
            days[day] = {
              day,
              tempHigh: item.main.temp_max,
              tempLow: item.main.temp_min,
              description: item.weather[0].description,
              icon: item.weather[0].icon
            };
          } else {
            days[day].tempHigh = Math.max(days[day].tempHigh, item.main.temp_max);
            days[day].tempLow = Math.min(days[day].tempLow, item.main.temp_min);
          }
        });

        setForecast(Object.values(days).slice(0, 5));
      } catch (error) {
        console.error("Error fetching forecast:", error);
      }
    };

    fetchForecast();
  }, [city]);

  if (!forecast.length) return <div className="text-white">Loading forecast...</div>;

  return (
    <div className="w-full md:w-96 p-2 mr-5">
      <h2 className="text-xl font-semibold text-white mb-3">5-Day Forecast</h2>
      <div className="space-y-2">
        {forecast.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between rounded-lg bg-[#182635] shadow-lg p-3"
          >
            <span className="font-medium text-gray-200 w-16">{item.day}</span>
            <span className="flex items-center text-gray-400 w-40">
              <img
                src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`}
                className="w-8 h-8 mr-2"
                alt={item.description}
              />
              <span className="capitalize">{item.description}</span>
            </span>
            <span className="font-semibold text-gray-100 w-10 text-right">
              {Math.round(item.tempHigh)}°
            </span>
            <span className="text-gray-400 w-10 text-left">
              {Math.round(item.tempLow)}°
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DayForecast;
