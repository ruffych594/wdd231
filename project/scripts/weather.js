const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=-17.83&longitude=31.05' +
  '&current=temperature_2m,relative_humidity_2m&daily=temperature_2m_max' +
  '&timezone=Africa%2FHarare&forecast_days=1';

export async function getHarareWeather() {
  try {
    const response = await fetch(WEATHER_URL);
    if (!response.ok) {
      throw new Error(`Weather request failed: ${response.status}`);
    }
    const data = await response.json();
    return {
      temp: data.current.temperature_2m,
      humidity: data.current.relative_humidity_2m,
      max: data.daily.temperature_2m_max[0]
    };
  } catch (error) {
    console.error('Could not load weather:', error);
    return null;
  }
}

export function heatAdvice(maxTemp) {
  if (maxTemp >= 30) {
    return {
      level: 'High heat-stress risk',
      tips: [
        'Give cool, fresh water in extra drinkers and refill often.',
        'Open all vents and shade the walls facing the sun.',
        'Feed in the early morning and late afternoon, not at midday.',
        'Expect fewer and smaller eggs; this should recover when it cools.'
      ]
    };
  }
  if (maxTemp >= 26) {
    return {
      level: 'Warm: watch your hens',
      tips: [
        'Check that drinkers are full and in the shade.',
        'Look for panting and wings held away from the body.',
        'Keep the house well ventilated in the afternoon.'
      ]
    };
  }
  return {
    level: 'Comfortable for laying',
    tips: [
      'Hens lay best at about 18–24 °C.',
      'Close side curtains at night if it turns cold or windy.'
    ]
  };
}
