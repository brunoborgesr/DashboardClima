import { CityWeather } from "@/types/weather";

interface WeatherCardProps {
  data: CityWeather;
}

// Retorna cor de fundo baseada na temperatura (feature bônus do slide)
function getTemperatureColor(temp: number): string {
  if (temp < 15) return "bg-blue-100 border-blue-300";
  if (temp < 25) return "bg-green-100 border-green-300";
  if (temp < 35) return "bg-orange-100 border-orange-300";
  return "bg-red-100 border-red-300";
}

// Retorna emoji baseado no weather_code da Open-Meteo
function getWeatherEmoji(code: number): string {
  if (code === 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 48) return "🌫️";
  if (code <= 57) return "🌧️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "❄️";
  if (code <= 82) return "🌦️";
  if (code <= 99) return "⛈️";
  return "🌡️";
}

// Retorna texto descritivo da temperatura
function getTemperatureLabel(temp: number): string {
  if (temp < 15) return "Frio";
  if (temp < 25) return "Agradável";
  if (temp < 35) return "Quente";
  return "Muito Quente";
}

export default function WeatherCard({ data }: WeatherCardProps) {
  const { city, current } = data;
  const colorClass = getTemperatureColor(current.temperature);
  const emoji = getWeatherEmoji(current.weatherCode);
  const label = getTemperatureLabel(current.temperature);

  return (
    <div className={`rounded-2xl border-2 shadow-lg p-5 flex flex-col gap-4 transition-transform hover:scale-105 ${colorClass}`}>
      
      {/* Cabeçalho do card */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">{city.name}</h2>
          <span className="text-sm text-gray-500">{city.state}</span>
        </div>
        <span className="text-5xl">{emoji}</span>
      </div>

      {/* Temperatura principal */}
      <div className="flex items-end gap-2">
        <span className="text-6xl font-extrabold text-gray-800">
          {Math.round(current.temperature)}°
        </span>
        <div className="mb-2 flex flex-col">
          <span className="text-sm font-semibold text-gray-600">Celsius</span>
          <span className="text-xs text-gray-500">{label}</span>
        </div>
      </div>

      {/* Umidade e vento */}
      <div className="flex justify-between border-t border-gray-200 pt-3">
        <div className="flex flex-col items-center gap-1">
          <span className="text-2xl">💧</span>
          <span className="text-lg font-bold text-gray-700">
            {current.humidity}%
          </span>
          <span className="text-xs text-gray-500">Umidade</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="text-2xl">💨</span>
          <span className="text-lg font-bold text-gray-700">
            {Math.round(current.windSpeed)} km/h
          </span>
          <span className="text-xs text-gray-500">Vento</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="text-2xl">🌡️</span>
          <span className="text-lg font-bold text-gray-700">
            {current.weatherCode}
          </span>
          <span className="text-xs text-gray-500">Código</span>
        </div>
      </div>

    </div>
  );
}