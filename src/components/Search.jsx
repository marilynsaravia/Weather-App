import React from 'react';

const Search = ({
  location,
  setLocation,
  searchLocation,
  theme = 'dark',
  onToggleTheme,
}) => {
  const isLight = theme === 'light';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 20) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <header
      className={`w-full flex flex-col md:flex-row items-center justify-between gap-4 px-6 py-4 transition-colors duration-200 ${
        isLight
          ? 'bg-[#f4f5f7] text-zinc-900'
          : 'bg-[#0f0f11] text-white'
      }`}
    >
      <div className="flex flex-col text-center md:text-left">
        <span
          className={`text-sm font-normal ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}
        >
          Hi, Weatherie
        </span>
        <h1
          className={`text-xl sm:text-2xl font-semibold tracking-tight ${
            isLight ? 'text-zinc-900' : 'text-white'
          }`}
        >
          {getGreeting()}
        </h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 w-full md:w-auto justify-center md:justify-end">
        {/* Input de búsqueda */}
        <div className="relative flex items-center w-full max-w-[320px] sm:w-[300px]">
          <svg
            className={`w-4 h-4 absolute left-4 pointer-events-none ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
            />
          </svg>
          <input
            className={`w-full py-2.5 pl-11 pr-4 text-sm rounded-full border focus:outline-none transition-colors ${
              isLight
                ? 'text-zinc-900 bg-white border-zinc-200/90 placeholder:text-zinc-400 focus:border-zinc-400'
                : 'text-zinc-200 bg-[#1c1c1e] border-zinc-800/80 placeholder:text-zinc-500 focus:border-zinc-600'
            }`}
            placeholder="Search your location"
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            onKeyDown={searchLocation}
          />
        </div>

        {/* Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className={`flex items-center p-1 rounded-full border shrink-0 cursor-pointer transition-colors ${
            isLight
              ? 'bg-white border-zinc-200/90'
              : 'bg-[#1c1c1e] border-zinc-800/80'
          }`}
        >
          {/* Icono Sol */}
          <span
            className={`p-1.5 rounded-full transition-colors ${
              isLight
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-500'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v1m0 16v1m8.66-10h-1M4.34 12h-1m15.07 6.07l-.7-.7M6.34 6.34l-.7-.7m12.02 0l-.7.7M6.34 17.66l-.7.7M12 8a4 4 0 100 8 4 4 0 000-8z"
              />
            </svg>
          </span>

          {/* Icono Luna */}
          <span
            className={`p-1.5 rounded-full transition-colors ${
              !isLight
                ? 'bg-zinc-800 text-zinc-200'
                : 'text-zinc-400'
            }`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          </span>
        </button>

        {/* Logo */}
        <div
          className={`w-10 h-10 rounded-full font-extrabold text-lg tracking-tighter flex items-center justify-center shadow-sm select-none shrink-0 ${
            isLight
              ? 'bg-zinc-900 text-white'
              : 'bg-white text-[#0f0f11]'
          }`}
          title="Weather App"
        >
          W
        </div>
      </div>
    </header>
  );
};

export default Search;