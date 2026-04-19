import { City } from "@/types/weather";

interface CitySearchProps {
  cities: City[];
  selectedCities: City[];
  onToggleCity: (city: City) => void;
}

export default function CitySearch({ cities, selectedCities, onToggleCity }: CitySearchProps) {
  const isSelected = (city: City) =>
    selectedCities.some((c) => c.name === city.name);

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-4">

      {/* Título */}
      <div>
        <h2 className="text-lg font-bold text-gray-800">🗺️ Selecionar Cidades</h2>
        <p className="text-sm text-gray-500">
          Clique para adicionar ou remover uma cidade do dashboard
        </p>
      </div>

      {/* Grid de botões */}
      <div className="flex flex-wrap gap-2">
        {cities.map((city) => {
          const selected = isSelected(city);
          return (
            <button
              key={city.name}
              onClick={() => onToggleCity(city)}
              className={`
                px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200
                ${selected
                  ? "bg-blue-600 border-blue-600 text-white shadow-md scale-105"
                  : "bg-white border-gray-300 text-gray-600 hover:border-blue-400 hover:text-blue-600"
                }
              `}
            >
              {selected ? "✓ " : ""}{city.name} — {city.state}
            </button>
          );
        })}
      </div>

      {/* Contador */}
      <div className="text-xs text-gray-400 border-t pt-3">
        {selectedCities.length === 0
          ? "Nenhuma cidade selecionada"
          : `${selectedCities.length} cidade${selectedCities.length > 1 ? "s" : ""} selecionada${selectedCities.length > 1 ? "s" : ""}`
        }
      </div>

    </div>
  );
}