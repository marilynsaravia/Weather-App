import React from 'react';
import { convertTemp, getUnitSymbol } from '../utils/temperature';

const FeelsLike = ({ weatherData, unit = 'metric', theme = 'dark' }) => {
  const isLight = theme === 'light';

  if (!weatherData || !weatherData.main) {
    return null; // Si no hay datos, no renderiza nada.
  }

  const { feels_like } = weatherData.main;
  const convertedFeelsLike = convertTemp(feels_like, unit);
  const symbol = getUnitSymbol(unit);

  // Calculamoss siempre en °C para que no cambie al pasar a °F
  const getFeelsLikeStatus = (tempC) => {
    if (tempC <= 10) return 'Chilly feel';
    if (tempC <= 24) return 'Comfortable feel';
    return 'Warm feel';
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
            d="M12 16.9998L12.0071 17.0069M16 16.9998C16 19.209 14.2091 20.9998 12 20.9998C9.79086 20.9998 8 19.209 8 16.9998C8 15.9854 8.37764 15.0591 9 14.354L9 6C9 4.34315 10.3431 3 12 3C13.6569 3 15 4.34315 15 6V14.354C15.6224 15.0591 16 15.9854 16 16.9998ZM13 16.9998C13 17.5521 12.5523 17.9998 12 17.9998C11.4477 17.9998 11 17.5521 11 16.9998C11 16.4475 11.4477 15.9998 12 15.9998C12.5523 15.9998 13 16.4475 13 16.9998Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-sm font-medium">Feels Like</span>
      </div>

      {/* Valor */}
      <div className="my-1">
        <span
          className={`text-3xl font-semibold tracking-tight ${
            isLight ? 'text-zinc-900' : 'text-white'
          }`}
        >
          {convertedFeelsLike}
          {symbol}
        </span>
      </div>

      {/* Descripción */}
      <p
        className={`text-xs ${
          isLight ? 'text-zinc-500' : 'text-zinc-400'
        }`}
      >
        {getFeelsLikeStatus(feels_like)}
      </p>
    </div>
  );
};

export default FeelsLike;