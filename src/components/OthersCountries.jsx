import React, { useState, useEffect } from 'react';
import Axios from 'axios';
import { convertTemp, getUnitSymbol } from '../utils/temperature';
import { WeatherIcon } from '../utils/weatherIcons';

const FEATURED_CITIES = [
  { query: 'London,GB', label: 'London', country: 'GB' },
  { query: 'Cochabamba,BO', label: 'Cochabamba', country: 'BO' },
  { query: 'Brisbane,AU', label: 'Brisbane', country: 'AU' },
];

const OthersCountries = ({ unit = 'metric', onSelectCity, theme = 'dark' }) => {
  const [citiesWeather, setCitiesWeather] = useState([]);
  const [loading, setLoading] = useState(true);
  const isLight = theme === 'light';

  const API_KEY = import.meta.env.VITE_APP_API_KEY;
  const symbol = getUnitSymbol(unit);

  useEffect(() => {
    if (!API_KEY) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    const fetchFeaturedCities = async () => {
      setLoading(true);
      try {
        const requests = FEATURED_CITIES.map((city) =>
          Axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
              city.query
            )}&lang=es&units=metric&appid=${API_KEY}`
          )
            .then((res) => ({
              id: city.query,
              name: res.data.name || city.label,
              country: res.data.sys?.country || city.country,
              temp: res.data.main?.temp,
              icon: res.data.weather?.[0]?.icon,
              conditionId: res.data.weather?.[0]?.id,
              description: res.data.weather?.[0]?.description || 'Weather',
              mainCondition: res.data.weather?.[0]?.main || '',
            }))
            .catch(() => null)
        );

        const results = await Promise.all(requests);
        if (isMounted) {
          setCitiesWeather(results.filter(Boolean));
        }
      } catch (error) {
        console.error('Error al cargar otras ciudades:', error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedCities();

    return () => {
      isMounted = false;
    };
  }, [API_KEY]);

  const formatCondition = (mainCond, desc) => {
    if (mainCond) return mainCond.replace(/([A-Z])/g, ' $1').trim();
    return desc ? desc.charAt(0).toUpperCase() + desc.slice(1) : '';
  };

  return (
    <section
      className={`w-full rounded-3xl p-6 shadow-xl border transition-colors duration-200 ${
        isLight
          ? 'bg-white border-zinc-200/90 text-zinc-900'
          : 'bg-[#161618] border-zinc-800/80 text-white'
      }`}
    >
      {/* Cabecera */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2
          className={`text-lg font-semibold tracking-tight ${
            isLight ? 'text-zinc-900' : 'text-white'
          }`}
        >
          Others Countries
        </h2>
        <span
          className={`text-xs ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}
        >
          Click to inspect
        </span>
      </div>

      {/* Lista de ciudades */}
      {loading ? (
        <p
          className={`text-sm py-2 ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}
        >
          Loading cities...
        </p>
      ) : citiesWeather.length > 0 ? (
        <div className="flex flex-col gap-3">
          {citiesWeather.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() => onSelectCity?.(`${city.name},${city.country}`)}
              className={`w-full flex items-center justify-between gap-3 transition-colors rounded-2xl px-4 py-3 text-left cursor-pointer border ${
                isLight
                  ? 'bg-[#f2f3f6] hover:bg-[#e8eaef] border-zinc-200/80 hover:border-zinc-300'
                  : 'bg-[#222225] hover:bg-[#27272b] border-zinc-800/70 hover:border-zinc-700'
              }`}
            >
              {/* Ciudad y condición */}
              <div className="flex items-center gap-3 min-w-0">
                {city.icon && (
                  <WeatherIcon
                    iconCode={city.icon}
                    conditionId={city.conditionId}
                    alt={city.description}
                    className="w-10 h-10 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <p
                    className={`text-sm font-medium truncate ${
                      isLight ? 'text-zinc-900' : 'text-white'
                    }`}
                  >
                    {city.name}, {city.country}
                  </p>
                  <p
                    className={`text-xs truncate ${
                      isLight ? 'text-zinc-500' : 'text-zinc-400'
                    }`}
                  >
                    {formatCondition(city.mainCondition, city.description)}
                  </p>
                </div>
              </div>

              {/* Temperatura °C / °F */}
              <span
                className={`text-lg font-semibold shrink-0 ${
                  isLight ? 'text-zinc-900' : 'text-white'
                }`}
              >
                {convertTemp(city.temp, unit)}
                {symbol}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-sm text-zinc-500">No cities available.</p>
      )}
    </section>
  );
};

export default OthersCountries;
