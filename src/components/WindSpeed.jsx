import React from 'react';

const WindSpeed = ({ weatherData, theme = 'dark' }) => {
  const isLight = theme === 'light';

  if (!weatherData || !weatherData.wind) {
    return null; // Si no hay datos, no renderiza nada.
  }

  const { speed } = weatherData.wind;
  const speedKmh = Math.round(speed * 3.6);

  const getWindDescription = (kmh) => {
    if (kmh < 12) return 'Light breeze';
    if (kmh < 29) return 'Moderate breeze';
    if (kmh < 50) return 'Strong wind';
    return 'High wind';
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
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15.7639 7C16.3132 6.38625 17.1115 6 18 6C19.6569 6 21 7.34315 21 9C21 10.6569 19.6569 12 18 12H3M8.50926 4.66667C8.87548 4.2575 9.40767 4 10 4C11.1046 4 12 4.89543 12 6C12 7.10457 11.1046 8 10 8H3M11.5093 19.3333C11.8755 19.7425 12.4077 20 13 20C14.1046 20 15 19.1046 15 18C15 16.8954 14.1046 16 13 16H3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-sm font-medium">Wind Status</span>
      </div>

      {/* Valor principal */}
      <div className="my-1">
        <span
          className={`text-3xl font-semibold tracking-tight ${
            isLight ? 'text-zinc-900' : 'text-white'
          }`}
        >
          {speedKmh}
        </span>
        <span
          className={`text-sm font-medium ml-1 ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}
        >
          km/h
        </span>
      </div>

      {/* Descripción */}
      <p
        className={`text-xs ${
          isLight ? 'text-zinc-500' : 'text-zinc-400'
        }`}
      >
        {getWindDescription(speedKmh)}
      </p>
    </div>
  );
};

export default WindSpeed;