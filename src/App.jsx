import { useState, useEffect } from 'react';
import Axios from 'axios'; // Importo la biblioteca Axios para poder realizar solicitudes HTTP, para poder interactuar con APIs y obtener los datos desde servidores.

import Result from './components/Result.jsx';
import Search from './components/Search.jsx';

const DEFAULT_CITY = 'Madrid';

function App() {
  const [data, setData] = useState({}); // Indica el estado para almacenar los datos obtenidos, inicialmente vacío.
  const [location, setLocation] = useState(''); // Indica el estado para almacenar la ubicación o ciudad actual, inicialmente una cadena vacía.
  const [unit, setUnit] = useState('metric'); // 'metric' = °C | 'imperial' = °F
  const [theme, setTheme] = useState('dark'); 
  const API_KEY = import.meta.env.VITE_APP_API_KEY;  

  const fetchWeather = (endpointUrl) => {
    if (!API_KEY) {
      console.error('Falta configurar VITE_APP_API_KEY en el archivo .env.');
      return;
    }

    Axios.get(endpointUrl)
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error('Error al obtener los datos del clima:', error);
      });
  };

  useEffect(() => {
    if (!API_KEY) return;

    const loadDefaultCity = () => {
      const cityUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(DEFAULT_CITY)}&lang=es&units=metric&appid=${API_KEY}`;
      fetchWeather(cityUrl);
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const coordsUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&lang=es&units=metric&appid=${API_KEY}`;
          fetchWeather(coordsUrl);
        },
        () => {
          // Cargamos la ciudadd por defecto
          loadDefaultCity();
        }
      );
    } else {
      loadDefaultCity();
    }
  }, [API_KEY]);

  const searchLocation = (event) => {
    if (event.key === 'Enter' && location.trim() !== '') {
      const cityUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location.trim())}&lang=es&units=metric&appid=${API_KEY}`;
      fetchWeather(cityUrl);
      setLocation('');
    }
  };

  const handleSelectCity = (cityQuery) => {
    if (!API_KEY || !cityQuery) return;
    const cityUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityQuery)}&lang=es&units=metric&appid=${API_KEY}`;
    fetchWeather(cityUrl);
  };

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div
      className={`flex flex-col justify-between min-h-screen relative gap-4 pb-6 transition-colors duration-200 ${
        theme === 'light'
          ? 'bg-[#f4f5f7] text-zinc-900'
          : 'bg-[#0f0f11] text-white'
      }`}
    >
      <div className="flex flex-col items-center w-full gap-4">
        <Search
          location={location}
          setLocation={setLocation}
          searchLocation={searchLocation}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />
        <Result
          weatherData={data}
          unit={unit}
          onUnitChange={setUnit}
          onSelectCity={handleSelectCity}
          theme={theme}
        />
      </div>

      <p
        className={`text-center text-sm transition-colors duration-200 ${
          theme === 'light' ? 'text-zinc-600' : 'text-zinc-400'
        }`}
      >
        Developed by:{' '}
        <a
          className={`font-medium no-underline transition-colors ${
            theme === 'light'
              ? 'text-slate-900 hover:text-slate-700'
              : 'text-slate-100 hover:text-slate-50'
          }`}
          href="https://www.linkedin.com/in/marilynsaravia/"
          target="_blank"
          rel="noreferrer"
        >
          Marilyn Saravia
        </a>
        .
      </p>
    </div>
  );
}

export default App;
