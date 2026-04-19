import { City, CityWeather } from "@/types/weather";

// Cidades brasileiras pré-definidas com coordenadas
export const CITIES: City[] = [
  { name: "São Luís", state: "MA", latitude: -2.53, longitude: -44.3 },
  { name: "São Paulo", state: "SP", latitude: -23.55, longitude: -46.63 },
  { name: "Rio de Janeiro", state: "RJ", latitude: -22.91, longitude: -43.17 },
  { name: "Brasília", state: "DF", latitude: -15.78, longitude: -47.93 },
  { name: "Fortaleza", state: "CE", latitude: -3.72, longitude: -38.54 },
  { name: "Manaus", state: "AM", latitude: -3.1, longitude: -60.02 },
];

// Função principal — chama nossa API Route interna
export async function fetchCityWeather(city: City): Promise<CityWeather> {
  const params = new URLSearchParams({
    latitude: city.latitude.toString(),
    longitude: city.longitude.toString(),
  });

  const response = await fetch(`/api/clima?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Erro ao buscar dados de ${city.name}`);
  }

  const data = await response.json();

  return {
    city,
    current: {
      temperature: data.current.temperature,
      humidity: data.current.humidity,
      windSpeed: data.current.windSpeed,
      weatherCode: data.current.weatherCode,
    },
    hourly: {
      times: data.hourly.times.map((t: string) => new Date(t)),
      temperatures: data.hourly.temperatures,
      humidities: data.hourly.humidities,
      windSpeeds: data.hourly.windSpeeds,
    },
  };
}

// Busca múltiplas cidades em paralelo
export async function fetchAllCities(cities: City[]): Promise<CityWeather[]> {
  const results = await Promise.allSettled(cities.map(fetchCityWeather));

  return results
    .filter((r): r is PromiseFulfilledResult<CityWeather> => r.status === "fulfilled")
    .map((r) => r.value);
}