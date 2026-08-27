import axios from 'axios'

const OPENWEATHER_CURRENT_URL = 'https://api.openweathermap.org/data/2.5/weather'
const OPENWEATHER_AIR_URL = 'https://api.openweathermap.org/data/2.5/air_pollution'
const OPEN_METEO_FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const openWeatherApiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

export const weatherCityList = [
  { id: 'city_01', name: '서울', query: 'Seoul,KR' },
  { id: 'city_02', name: '수원', query: 'Suwon,KR' },
  { id: 'city_03', name: '부산', query: 'Busan,KR' },
]

export function hasOpenWeatherApiKey() {
  return Boolean(openWeatherApiKey)
}

function normalizeStatus(status) {
  if (['Rain', 'Drizzle', 'Thunderstorm'].includes(status)) return '비'
  if (status === 'Clear') return '맑음'
  if (status === 'Clouds') return '구름'
  if (status === 'Snow') return '눈'
  return status
}

function validateCurrentWeather(data) {
  const weather = data.weather?.[0]

  if (
    !weather ||
    typeof data.name !== 'string' ||
    typeof data.coord?.lat !== 'number' ||
    typeof data.coord?.lon !== 'number' ||
    typeof data.main?.temp !== 'number' ||
    typeof data.main?.humidity !== 'number' ||
    typeof data.wind?.speed !== 'number'
  ) {
    throw new Error('INVALID_CURRENT_WEATHER_RESPONSE')
  }
}

export async function fetchWeatherByCity(city) {
  if (!hasOpenWeatherApiKey()) {
    throw new Error('OPENWEATHER_API_KEY_MISSING')
  }

  const currentResponse = await axios.get(OPENWEATHER_CURRENT_URL, {
    params: {
      q: city.query,
      appid: openWeatherApiKey,
      units: 'metric',
      lang: 'kr',
    },
  })

  const currentWeather = currentResponse.data
  validateCurrentWeather(currentWeather)

  const latitude = currentWeather.coord.lat
  const longitude = currentWeather.coord.lon

  const [airResponse, uvResponse] = await Promise.all([
    axios.get(OPENWEATHER_AIR_URL, {
      params: {
        lat: latitude,
        lon: longitude,
        appid: openWeatherApiKey,
      },
    }),
    axios.get(OPEN_METEO_FORECAST_URL, {
      params: {
        latitude,
        longitude,
        daily: 'uv_index_max',
        timezone: 'auto',
        forecast_days: 1,
      },
    }),
  ])

  const aqi = airResponse.data.list?.[0]?.main?.aqi
  const uvIndex = uvResponse.data.daily?.uv_index_max?.[0]

  if (typeof aqi !== 'number') {
    throw new Error('INVALID_AIR_POLLUTION_RESPONSE')
  }

  if (typeof uvIndex !== 'number') {
    throw new Error('INVALID_UV_RESPONSE')
  }

  return {
    id: city.id,
    name: city.name,
    sourceName: currentWeather.name,
    temp: currentWeather.main.temp,
    status: normalizeStatus(currentWeather.weather[0].main),
    description: currentWeather.weather[0].description,
    humidity: currentWeather.main.humidity,
    wind: currentWeather.wind.speed,
    coordinates: {
      latitude,
      longitude,
    },
    aqi,
    uvIndex,
  }
}

export async function fetchWeatherList() {
  return Promise.all(weatherCityList.map((city) => fetchWeatherByCity(city)))
}

export function getWeatherErrorMessage(error) {
  if (error instanceof Error && error.message === 'OPENWEATHER_API_KEY_MISSING') {
    return 'OpenWeather API Key가 필요합니다. VITE_OPENWEATHER_API_KEY를 설정해 주세요.'
  }

  if (axios.isAxiosError(error) && error.response?.status === 401) {
    return 'OpenWeather API Key가 유효하지 않습니다.'
  }

  return '날씨 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'
}
