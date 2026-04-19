import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const latitude = searchParams.get("latitude");
  const longitude = searchParams.get("longitude");

  // Validação dos parâmetros
  if (!latitude || !longitude) {
    return NextResponse.json(
      { error: "Latitude e longitude são obrigatórios" },
      { status: 400 }
    );
  }

  try {
    const params = new URLSearchParams({
      latitude,
      longitude,
      current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
      hourly: "temperature_2m,relative_humidity_2m,wind_speed_10m",
      timezone: "America/Sao_Paulo",
      forecast_days: "1",
    });

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?${params.toString()}`
    );

    if (!response.ok) {
      throw new Error("Erro ao buscar dados da Open-Meteo");
    }

    const raw = await response.json();

    // Monta os arrays de tempo para o histórico horário
    const times: string[] = raw.hourly.time.map((t: string) => new Date(t).toISOString());

    // Formata e devolve os dados para o frontend
    const data = {
      current: {
        temperature: raw.current.temperature_2m,
        humidity: raw.current.relative_humidity_2m,
        windSpeed: raw.current.wind_speed_10m,
        weatherCode: raw.current.weather_code,
      },
      hourly: {
        times,
        temperatures: raw.hourly.temperature_2m,
        humidities: raw.hourly.relative_humidity_2m,
        windSpeeds: raw.hourly.wind_speed_10m,
      },
    };

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Falha ao buscar dados meteorológicos" },
      { status: 500 }
    );
  }
}