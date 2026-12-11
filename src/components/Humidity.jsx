import React from 'react';

const Humidity = ({ weatherData, theme = 'dark' }) => {
  const isLight = theme === 'light';

  if (!weatherData || !weatherData.main) {
    return null; // Si no hay datos, no renderiza nada.
  }

  const { humidity } = weatherData.main;

  const getHumidityStatus = (value) => {
    if (value < 30) return 'Dry air';
    if (value <= 60) return 'Humidity is good';
    return 'High humidity';
  };

  return (
    <div
      className={`w-full h-full transition-colors duration-200 rounded-2xl p-5 flex flex-col justify-between gap-3 border ${
        isLight
          ? 'bg-[#f2f3f6] border-zinc-200/80 hover:border-zinc-300 text-zinc-900'
          : 'bg-[#222225] border-zinc-800/70 hover:border-zinc-700/80 text-white'
      }`}
    >
      {/* Cabecera: Icono + Título */}
      <div
        className={`flex items-center gap-2 ${
          isLight ? 'text-zinc-700' : 'text-zinc-200'
        }`}
      >
        <svg
          className={`w-5 h-5 shrink-0 ${
            isLight ? 'text-zinc-600' : 'text-zinc-300'
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21 14.7C21 18.1794 19.0438 21 15.5 21C11.9562 21 10 18.1794 10 14.7C10 11.2206 15.5 3 15.5 3C15.5 3 21 11.2206 21 14.7Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 8.2C8 9.7464 7.11083 11 5.5 11C3.88917 11 3 9.7464 3 8.2C3 6.6536 5.5 3 5.5 3C5.5 3 8 6.6536 8 8.2Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-sm font-medium">Humidity</span>
      </div>

      {/* Valor */}
      <div className="my-1">
        <span
          className={`text-3xl font-semibold tracking-tight ${
            isLight ? 'text-zinc-900' : 'text-white'
          }`}
        >
          {humidity}
        </span>
        <span
          className={`text-sm font-medium ml-1 ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}
        >
          %
        </span>
      </div>

      {/* Descripción */}
      <p
        className={`text-xs ${
          isLight ? 'text-zinc-500' : 'text-zinc-400'
        }`}
      >
        {getHumidityStatus(humidity)}
      </p>
    </div>
  );
};

export default Humidity;