"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { CityWeather } from "@/types/weather";

interface TemperatureChartProps {
  cities: CityWeather[];
}

// Cores para cada linha do gráfico
const CITY_COLORS = [
  "#2563eb", // azul
  "#16a34a", // verde
  "#dc2626", // vermelho
  "#d97706", // laranja
  "#7c3aed", // roxo
  "#0891b2", // ciano
];

export default function TemperatureChart({ cities }: TemperatureChartProps) {
  if (cities.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-center h-64">
        <p className="text-gray-400 text-sm">
          Selecione ao menos uma cidade para ver o gráfico
        </p>
      </div>
    );
  }

  // Monta os dados do gráfico — um objeto por hora
  const chartData = cities[0].hourly.times.map((time, index) => {
    const hour = time.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Para cada hora, adiciona a temperatura de cada cidade
    const point: Record<string, string | number> = { hour };
    cities.forEach((cityWeather) => {
      point[cityWeather.city.name] = parseFloat(
        cityWeather.hourly.temperatures[index]?.toFixed(1) ?? "0"
      );
    });

    return point;
  });

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-4">

      {/* Título */}
      <div>
        <h2 className="text-lg font-bold text-gray-800">
          📈 Variação de Temperatura — Últimas 24h
        </h2>
        <p className="text-sm text-gray-500">
          Temperatura em °C por hora · Fuso: America/São_Paulo
        </p>
      </div>

      {/* Gráfico */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="hour"
            tick={{ fontSize: 11, fill: "#6b7280" }}
            interval={3}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#6b7280" }}
            tickFormatter={(v: number) => `${v}°`}
            domain={["auto", "auto"]}
          />
          <Tooltip
            formatter={(value) => [`${Number(value).toFixed(1)}°C`]}
            labelFormatter={(label) => `🕐 ${label}`}
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              fontSize: "13px",
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: "13px", paddingTop: "12px" }}
          />
          {cities.map((cityWeather, index) => (
            <Line
              key={cityWeather.city.name}
              type="monotone"
              dataKey={cityWeather.city.name}
              stroke={CITY_COLORS[index % CITY_COLORS.length]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}