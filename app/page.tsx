"use client";

import { useState, useEffect } from "react";
import { City, CityWeather } from "@/types/weather";
import { CITIES, fetchAllCities } from "@/lib/api";
import Header from "@/components/Header";
import WeatherCard from "@/components/WeatherCard";
import CitySearch from "@/components/CitySearch";
import TemperatureChart from "@/components/TemperatureChart";

export default function Home() {
  const [selectedCities, setSelectedCities] = useState<City[]>(CITIES.slice(0, 3));
  const [weatherData, setWeatherData] = useState<CityWeather[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Busca os dados sempre que as cidades selecionadas mudarem
  useEffect(() => {
    if (selectedCities.length === 0) {
      setWeatherData([]);
      setLoading(false);
      return;
    }

    async function loadWeather() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchAllCities(selectedCities);
        setWeatherData(data);
        setLastUpdated(new Date());
      } catch (err) {
        setError("Erro ao carregar dados meteorológicos. Tente novamente.");
      } finally {
        setLoading(false);
      }
    }

    loadWeather();
  }, [selectedCities]);

  // Adiciona ou remove cidade da seleção
  function handleToggleCity(city: City) {
    setSelectedCities((prev) => {
      const exists = prev.some((c) => c.name === city.name);
      if (exists) {
        return prev.filter((c) => c.name !== city.name);
      }
      return [...prev, city];
    });
  }

  return (
    <main className="min-h-screen bg-gray-100">

      {/* Header */}
      <Header
        selectedCities={selectedCities}
        totalCities={CITIES.length}
        lastUpdated={lastUpdated}
      />

      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6">

        {/* Seleção de cidades */}
        <CitySearch
          cities={CITIES}
          selectedCities={selectedCities}
          onToggleCity={handleToggleCity}
        />

        {/* Estado de erro */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-red-600 text-sm">
            ⚠️ {error}
          </div>
        )}

        {/* Estado de carregamento */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedCities.map((city) => (
              <div
                key={city.name}
                className="rounded-2xl border-2 border-gray-200 shadow-md p-5 h-48 bg-white animate-pulse flex flex-col gap-3"
              >
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-10 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-200 rounded w-2/3" />
              </div>
            ))}
          </div>
        )}

        {/* Cards por cidade */}
        {!loading && weatherData.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {weatherData.map((data) => (
              <WeatherCard key={data.city.name} data={data} />
            ))}
          </div>
        )}

        {/* Nenhuma cidade selecionada */}
        {!loading && selectedCities.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-10 text-center text-gray-400">
            <span className="text-5xl">🗺️</span>
            <p className="mt-4 text-lg font-medium">Nenhuma cidade selecionada</p>
            <p className="text-sm mt-1">Selecione ao menos uma cidade acima para ver os dados</p>
          </div>
        )}

        {/* Gráfico de histórico */}
        {!loading && weatherData.length > 0 && (
          <TemperatureChart cities={weatherData} />
        )}

      </div>
    </main>
  );
}