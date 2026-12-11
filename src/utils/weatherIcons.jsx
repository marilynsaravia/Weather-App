import React from 'react';

import sunImg from '../assets/weather/sun.png';
import moonImg from '../assets/weather/moon.png';
import cloudyImg from '../assets/weather/cloudy.png';
import partlyCloudyImg from '../assets/weather/partly-cloudy.png';
import drizzleImg from '../assets/weather/drizzle.png';
import sunRainImg from '../assets/weather/sun-rain.png';
import rainImg from '../assets/weather/rain.png';
import stormImg from '../assets/weather/storm.png';
import stormRainImg from '../assets/weather/storm-rain.png';
import snowflakeImg from '../assets/weather/snowflake.png';
import snowImg from '../assets/weather/snow.png';
import sleetImg from '../assets/weather/sleet.png';

const ICON_MAP = {
  '01d': sunImg,
  '01n': moonImg,
  '02d': partlyCloudyImg,
  '02n': partlyCloudyImg,
  '03d': cloudyImg,
  '03n': cloudyImg,
  '04d': cloudyImg,
  '04n': cloudyImg,
  '09d': drizzleImg,
  '09n': drizzleImg,
  '10d': sunRainImg,
  '10n': rainImg,
  '11d': stormImg,
  '11n': stormImg,
  '13d': snowImg,
  '13n': snowImg,
  '50d': cloudyImg,
  '50n': cloudyImg,
};

export const WeatherIcon = ({
  iconCode,
  conditionId,
  alt = 'Weather icon',
  className = 'w-12 h-12',
}) => {
  let src = ICON_MAP[iconCode];

  if (typeof conditionId === 'number') {
    if (conditionId >= 200 && conditionId <= 202) {
      src = stormRainImg;
    } else if (conditionId >= 611 && conditionId <= 616) {
      src = sleetImg;
    } else if (conditionId === 600 || conditionId === 620) {
      src = snowflakeImg;
    }
  }

  const finalSrc =
    src || `https://openweathermap.org/img/wn/${iconCode || '01d'}@2x.png`;

  return (
    <img
      src={finalSrc}
      alt={alt}
      className={`${className} object-contain select-none`}
    />
  );
};