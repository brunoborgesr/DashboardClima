// Dados atuais de uma cidade
export interface CurrentWeather {
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
}

// Um ponto de dado horário
export interface HourlyPoint {
  time: Date;
  temperature: number;
}

// Dados horários agregados
export interface HourlyWeather {
  times: Date[];
  temperatures: number[];
  humidities: number[];
  windSpeeds: number[];
}

// Estrutura completa de uma cidade
export interface CityWeather {
  city: City;
  current: CurrentWeather;
  hourly: HourlyWeather;
}

// Definição de uma cidade
export interface City {
  name: string;
  state: string;
  latitude: number;
  longitude: number;
}

// Estado de carregamento/erro por cidade
export interface WeatherState {
  data: CityWeather | null;
  loading: boolean;
  error: string | null;
}