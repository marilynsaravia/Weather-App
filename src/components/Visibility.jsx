import React from 'react';

const Visibility = ({ weatherData, theme = 'dark' }) => {
  const isLight = theme === 'light';

  if (!weatherData || typeof weatherData.visibility !== 'number') {
    return null;
  }

  const visibilityKm = (weatherData.visibility / 1000).toFixed(
    weatherData.visibility % 1000 === 0 ? 0 : 1
  );

  const getVisibilityNote = (km) => {
    const numericKm = Number(km);
    if (numericKm >= 10) return 'Clear visibility';
    if (numericKm >= 4) return 'Moderate visibility';
    return 'Low visibility';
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
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="12"
            r="3"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
        <span className="text-sm font-medium">Visibility</span>
      </div>

      {/* Valor */}
      <div className="my-1">
        <span
          className={`text-3xl font-semibold tracking-tight ${
            isLight ? 'text-zinc-900' : 'text-white'
          }`}
        >
          {visibilityKm}
        </span>
        <span
          className={`text-sm font-medium ml-1 ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}
        >
          km
        </span>
      </div>

      {/* Descripción */}
      <p
        className={`text-xs ${
          isLight ? 'text-zinc-500' : 'text-zinc-400'
        }`}
      >
        {getVisibilityNote(visibilityKm)}
      </p>
    </div>
  );
};

export default Visibility;