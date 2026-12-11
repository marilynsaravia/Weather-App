import React, { useState, useEffect } from 'react';
import CurrentWeather from './CurrentWeather';
import OthersCountries from './OthersCountries';
import FeelsLike from './FeelsLike';
import Forecast from './Forecast';
import Humidity from './Humidity';
import WindSpeed from './WindSpeed';
import TemperatureMin from './TemperatureMin';
import TemperatureMax from './TemperatureMax';
import Visibility from './Visibility';

const Result = ({
  weatherData,
  unit = 'metric',
  onUnitChange,
  onSelectCity,
  theme = 'dark',
}) => {
  const [forecastData, setForecastData] = useState({});
  const isLight = theme === 'light';

  useEffect(() => {
    if (weatherData?.name) {
      const fetchForecastData = async () => {
        const API_KEY = import.meta.env.VITE_APP_API_KEY;
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
          weatherData.name
        )}&appid=${API_KEY}&lang=es&units=metric`;

        try {
          const response = await fetch(forecastUrl);
          const data = await response.json();

          if (!Array.isArray(data.list)) {
            setForecastData({});
            return;
          }

          const dailyForecasts = data.list.reduce((acc, forecast) => {
            const date = forecast.dt_txt.split(' ')[0];
            if (!acc[date]) {
              acc[date] = {
                temp: 0,
                count: 0,
                description: forecast.weather[0].description,
                icon: forecast.weather[0].icon,
              };
            }
            acc[date].temp += forecast.main.temp;
            acc[date].count += 1;
            return acc;
          }, {});

          Object.keys(dailyForecasts).forEach((date) => {
            dailyForecasts[date].temp /= dailyForecasts[date].count;
          });

          setForecastData(dailyForecasts);
        } catch (error) {
          console.error('Error fetching forecast data:', error);
          setForecastData({});
        }
      };

      fetchForecastData();
    }
  }, [weatherData]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex justify-center items-center">
      {weatherData?.weather ? (
        <div className="w-full flex flex-col gap-5">
          {/* Fila 1: Current Weather + Today's Highlight */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 min-w-0 w-full flex [&>section]:h-full">
              <CurrentWeather
                weatherData={weatherData}
                unit={unit}
                onUnitChange={onUnitChange}
                theme={theme}
              />
            </div>

            <div className="lg:col-span-7 min-w-0 w-full flex">
              <section
                className={`w-full h-full min-w-0 rounded-3xl p-4 sm:p-5 shadow-xl border transition-colors flex flex-col justify-between ${
                  isLight
                    ? 'bg-white border-zinc-200/90 text-zinc-900'
                    : 'bg-[#161618] border-zinc-800/80 text-white'
                }`}
              >
                <h2
                  className={`text-lg sm:text-xl font-semibold tracking-tight mb-3.5 ${
                    isLight ? 'text-zinc-900' : 'text-white'
                  }`}
                >
                  Today&apos;s Highlight
                </h2>

                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 flex-1 [&_>div]:min-w-0 [&_>div]:p-3.5 [&_>div]:gap-1.5 ${
                    isLight
                      ? '[&_>div]:bg-[#f2f3f6] [&_>div]:border-zinc-200/80 [&_>div]:text-zinc-900 [&_>div_p]:text-zinc-600'
                      : ''
                  }`}
                >
                  <FeelsLike weatherData={weatherData} unit={unit} theme={theme} />
                  <Humidity weatherData={weatherData} theme={theme} />
                  <WindSpeed weatherData={weatherData} theme={theme} />
                  <TemperatureMin weatherData={weatherData} unit={unit} theme={theme} />
                  <TemperatureMax weatherData={weatherData} unit={unit} theme={theme} />
                  <Visibility weatherData={weatherData} theme={theme} />
                </div>
              </section>
            </div>
          </div>

          {/* Fila 2: Others Countries + 5 Day Forecast */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 min-w-0 w-full flex [&>section]:h-full">
              <OthersCountries
                unit={unit}
                onSelectCity={onSelectCity}
                theme={theme}
              />
            </div>

            <div className="lg:col-span-7 min-w-0 w-full flex [&>div]:h-full">
              <Forecast forecastData={forecastData} unit={unit} theme={theme} />
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`w-full max-w-xl rounded-3xl my-8 p-6 text-center shadow-lg border ${
            isLight
              ? 'bg-white border-zinc-200/90 text-zinc-700'
              : 'bg-[#161618] border-zinc-800/80 text-zinc-300'
          }`}
        >
          <p className="text-base sm:text-lg">Loading weather data...</p>
        </div>
      )}
    </div>
  );
};

export default Result;