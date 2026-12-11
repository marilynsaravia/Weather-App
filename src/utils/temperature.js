export const convertTemp = (tempInCelsius, unit = 'metric') => {
  if (typeof tempInCelsius !== 'number' || Number.isNaN(tempInCelsius)) {
    return '--';
  }
  if (unit === 'imperial') {
    return Math.round((tempInCelsius * 9) / 5 + 32);
  }
  return Math.round(tempInCelsius);
};

export const getUnitSymbol = (unit = 'metric') => (unit === 'imperial' ? '°F' : '°C');