import React, { useRef } from 'react';
import { convertTemp, getUnitSymbol } from '../utils/temperature';
import { WeatherIcon } from '../utils/weatherIcons';


const Forecast = ({ forecastData, unit = 'metric', theme = 'dark' }) => {
  const scrollRef = useRef(null);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isLight = theme === 'light';
  const symbol = getUnitSymbol(unit);

  const filteredData = Object.entries(forecastData || {}).filter(([dateTime]) => {
    const forecastDate = new Date(dateTime);
    return forecastDate >= today;
  });

  const formatDayLabel = (dateString) => {
    const date = new Date(dateString);
    const isToday =
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();

    if (isToday) return 'Today';
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -240 : 240,
      behavior: 'smooth',
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleScroll('left');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleScroll('right');
    }
  };

  return (
    <div
      className={`w-full rounded-3xl p-6 shadow-lg border transition-colors duration-200 ${
        isLight
          ? 'bg-white border-zinc-200/90 text-zinc-900'
          : 'bg-[#161618] border-zinc-800/80 text-white'
      }`}
    >
      <div className="flex items-center justify-between gap-3 mb-5">
        <h2
          className={`text-xl font-semibold tracking-tight ${
            isLight ? 'text-zinc-900' : 'text-white'
          }`}
        >
          5 Day Forecast
        </h2>

        {filteredData.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              aria-label="Scroll forecast left"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer border ${
                isLight
                  ? 'bg-[#f2f3f6] border-zinc-200/80 hover:border-zinc-300 text-zinc-700 hover:text-zinc-900'
                  : 'bg-[#222225] border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white'
              }`}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              aria-label="Scroll forecast right"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer border ${
                isLight
                  ? 'bg-[#f2f3f6] border-zinc-200/80 hover:border-zinc-300 text-zinc-700 hover:text-zinc-900'
                  : 'bg-[#222225] border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white'
              }`}
            >
              ›
            </button>
          </div>
        )}
      </div>

     
      {filteredData.length > 0 ? (
        <div
          ref={scrollRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className={`flex items-stretch gap-4 overflow-x-auto scroll-smooth rounded-2xl focus:outline-none focus:ring-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
            isLight ? 'focus:ring-zinc-300' : 'focus:ring-zinc-700'
          }`}
        >
          {filteredData.map(([date, data], index) => (
            <div
              key={index}
              className={`flex-1 min-w-[112px] sm:min-w-[122px] shrink-0 flex flex-col items-center justify-between transition-colors rounded-3xl py-5 px-3 text-center border ${
                isLight
                  ? 'bg-[#f2f3f6] border-zinc-200/80 hover:border-zinc-300'
                  : 'bg-[#222225] border-zinc-800/60 hover:border-zinc-700'
              }`}
            >
              <p
                className={`text-sm font-medium ${
                  isLight ? 'text-zinc-700' : 'text-zinc-300'
                }`}
              >
                {formatDayLabel(date)}
              </p>

              <div
                className={`w-14 h-[1px] my-3 bg-gradient-to-r from-transparent to-transparent ${
                  isLight ? 'via-zinc-300' : 'via-zinc-500/60'
                }`}
              />

              <div className="my-2 flex items-center justify-center">
                <WeatherIcon
                  iconCode={data.icon}
                  conditionId={data.id}
                  alt={data.description || 'Weather icon'}
                  className="w-14 h-14 drop-shadow-[0_6px_10px_rgba(0,0,0,0.25)]"
                />
              </div>

              <p
                className={`text-xl font-semibold mt-2 ${
                  isLight ? 'text-zinc-900' : 'text-white'
                }`}
              >
                {convertTemp(data.temp, unit)}
                {symbol}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-zinc-500">No forecast data available.</p>
      )}
    </div>
  );
};

export default Forecast;
