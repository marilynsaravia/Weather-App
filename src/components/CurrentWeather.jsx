import React, { useState } from 'react';
import { convertTemp, getUnitSymbol } from '../utils/temperature';
import { WeatherIcon } from '../utils/weatherIcons';

const CurrentWeather = ({
  weatherData,
  unit = 'metric',
  onUnitChange,
  theme = 'dark',
}) => {
  const [openMenu, setOpenMenu] = useState(false);
  const isLight = theme === 'light';

  if (!weatherData || !weatherData.weather || !weatherData.main) {
    return null;
  }

  const { icon, description, main: weatherMain } = weatherData.weather[0];
  const { temp, temp_min, feels_like } = weatherData.main;
  const cityName = weatherData.name;
  const countryCode = weatherData.sys?.country;

  const now = new Date();
  const weekday = now.toLocaleDateString('en-US', { weekday: 'long' });
  const day = now.toLocaleDateString('en-US', { day: '2-digit' });
  const month = now.toLocaleDateString('en-US', { month: 'short' });
  const year = now.getFullYear();
  const formattedDate = `${day} ${month},${year}`;

  const symbol = getUnitSymbol(unit);

  const formatConditionTitle = (rawMain, rawDesc) => {
    if (rawMain) {
      return rawMain.replace(/([A-Z])/g, ' $1').trim();
    }
    return rawDesc ? rawDesc.charAt(0).toUpperCase() + rawDesc.slice(1) : '';
  };

  const handleSelectUnit = (selectedUnit) => {
    onUnitChange?.(selectedUnit);
    setOpenMenu(false);
  };

  return (
    <section
      className={`w-full rounded-3xl p-6 shadow-xl flex flex-col justify-between gap-6 border transition-colors duration-200 ${
        isLight
          ? 'bg-white border-zinc-200/90 text-zinc-900'
          : 'bg-[#18181a] border-zinc-800/80 text-white'
      }`}
    >
      {/* Cabecera superior: Ubicación y selector °C / °F  */}
      <div className="flex items-center justify-between gap-3">
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${
            isLight
              ? 'bg-[#f2f3f6] border-zinc-200/80 text-zinc-800'
              : 'bg-[#232326] border-zinc-800/90 text-zinc-200'
          }`}
        >
          <svg
            className={`w-4 h-4 shrink-0 ${
              isLight ? 'text-zinc-600' : 'text-zinc-300'
            }`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
            />
          </svg>
          <span>
            {cityName}
            {countryCode ? `, ${countryCode}` : ''}
          </span>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu((prev) => !prev)}
            aria-expanded={openMenu}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer border ${
              isLight
                ? 'bg-[#f2f3f6] border-zinc-200/80 hover:border-zinc-300 text-zinc-800'
                : 'bg-[#232326] border-zinc-800/90 hover:border-zinc-700 text-zinc-200'
            }`}
          >
            <span>{symbol}</span>
            <svg
              className={`w-3.5 h-3.5 transition-transform ${
                openMenu ? 'rotate-180' : ''
              } ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {openMenu && (
            <div
              className={`absolute right-0 mt-2 w-24 rounded-2xl p-1 shadow-xl z-20 border ${
                isLight
                  ? 'bg-white border-zinc-200'
                  : 'bg-[#232326] border-zinc-700/80'
              }`}
            >
              <button
                type="button"
                onClick={() => handleSelectUnit('metric')}
                className={`w-full text-left px-3 py-1.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  unit === 'metric'
                    ? isLight
                      ? 'bg-zinc-900 text-white'
                      : 'bg-zinc-700 text-white'
                    : isLight
                      ? 'text-zinc-700 hover:bg-zinc-100'
                      : 'text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                °C
              </button>
              <button
                type="button"
                onClick={() => handleSelectUnit('imperial')}
                className={`w-full text-left px-3 py-1.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  unit === 'imperial'
                    ? isLight
                      ? 'bg-zinc-900 text-white'
                      : 'bg-zinc-700 text-white'
                    : isLight
                      ? 'text-zinc-700 hover:bg-zinc-100'
                      : 'text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                °F
              </button>
            </div>
          )}
        </div>
      </div>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
        {/* Izquierda: Día, fecha e icono */}
        <div className="flex flex-col">
          <h2
            className={`text-3xl sm:text-4xl font-semibold tracking-tight ${
              isLight ? 'text-zinc-900' : 'text-white'
            }`}
          >
            {weekday}
          </h2>
          <p
            className={`text-sm mt-1 ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}
          >
            {formattedDate}
          </p>

          <div className="mt-4 flex items-center justify-center sm:justify-start sm:pl-6">
            <div className="mt-4 flex items-center justify-center sm:justify-start sm:pl-6">
            <WeatherIcon
              iconCode={icon}
              conditionId={weatherData.weather[0]?.id}
              alt={description || 'Weather icon'}
              className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-[0_12px_16px_rgba(0,0,0,0.25)]"
            />
          </div>
          </div>
        </div>

        {/* Derecha: Temperatura actual, mínima, estadoo y sensación térmica */}
        <div className="flex flex-col sm:items-end justify-between sm:text-right gap-8">
          <div>
            <div
              className={`text-4xl sm:text-5xl font-semibold tracking-tight ${
                isLight ? 'text-zinc-900' : 'text-white'
              }`}
            >
              {convertTemp(temp, unit)}
              {symbol}
            </div>
            {typeof temp_min === 'number' && (
              <div
                className={`text-lg sm:text-xl font-medium mt-0.5 ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                /{convertTemp(temp_min, unit)}
                {symbol}
              </div>
            )}
          </div>

          <div>
            <p
              className={`text-lg sm:text-xl font-medium ${
                isLight ? 'text-zinc-800' : 'text-zinc-100'
              }`}
            >
              {formatConditionTitle(weatherMain, description)}
            </p>
            {typeof feels_like === 'number' && (
              <p
                className={`text-xs sm:text-sm mt-1 ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                Feels like {convertTemp(feels_like, unit)}°
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurrentWeather;
