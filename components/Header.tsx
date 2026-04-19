import { City } from "@/types/weather";

interface HeaderProps {
  selectedCities: City[];
  totalCities: number;
  lastUpdated: Date | null;
}

export default function Header({ selectedCities, totalCities, lastUpdated }: HeaderProps) {
  const formattedTime = lastUpdated
    ? lastUpdated.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        
        {/* Logo e título */}
        <div className="flex items-center gap-3">
          <span className="text-4xl">🌤️</span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Dashboard Meteorológico
            </h1>
            <p className="text-blue-200 text-sm">
              Dados em tempo real via Open-Meteo
            </p>
          </div>
        </div>

        {/* Informações de status */}
        <div className="flex flex-col md:items-end gap-1">
          <span className="text-sm text-blue-100">
            🗺️ {selectedCities.length} de {totalCities} cidades exibidas
          </span>
          {formattedTime && (
            <span className="text-sm text-blue-200">
              🕐 Atualizado às {formattedTime}
            </span>
          )}
          {!formattedTime && (
            <span className="text-sm text-blue-300 animate-pulse">
              ⏳ Carregando dados...
            </span>
          )}
        </div>

      </div>
    </header>
  );
}