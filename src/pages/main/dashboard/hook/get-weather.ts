import { useQuery } from '@tanstack/react-query';
import { fetchWeatherApi } from 'openmeteo';

export interface IAirQualityParams {
  latitude: number;
  longitude: number;
  hourly?: string[];
  past_days?: number;
  forecast_days?: number;
  /** 'YYYY-MM-DD' — when both are set, they take precedence over past_days/forecast_days */
  start_date?: string;
  end_date?: string;
  isDashBoard?:boolean
  /** when false, the query does not fire (default true) */
  enabled?: boolean;
}

export interface IAirQualityData {
  coordinates: {
    latitude: number;
    longitude: number;
    elevation: number;
    utcOffsetSeconds: number;
  };
  hourly: {
    time: Date[];
    pm10?: Float32Array | null;
    pm2_5?: Float32Array | null;
    carbon_monoxide?: Float32Array | null;
    nitrogen_dioxide?: Float32Array | null;
    ozone?: Float32Array | null;
    carbon_dioxide?: Float32Array | null;
    dust?: Float32Array | null;
    uv_index?: Float32Array | null;
  };
}

const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';

const fetchAirQuality = async ({
  latitude,
  longitude,
  hourly = ['pm10', 'pm2_5'],
  past_days = 7,
  forecast_days = 7,
  start_date,
  end_date,
  isDashBoard=false
}: IAirQualityParams): Promise<IAirQualityData> => {
  const useDateRange = Boolean(start_date && end_date);
  const responses = await fetchWeatherApi(AIR_QUALITY_URL, {
    latitude,
    longitude,
    hourly,
    // interpret start/end dates (and daily boundaries) in the location's timezone
    timezone: 'auto',
    ...(useDateRange
      ? { start_date, end_date }
      : { past_days, forecast_days }),
  });

  const response = responses[0];
  if (!response) {
    throw new Error('No air quality data returned');
  }

  const utcOffsetSeconds = response.utcOffsetSeconds();
  const hourlyData = response.hourly();
  if (!hourlyData) {
    throw new Error('Missing hourly air quality data');
  }

  const start = Number(hourlyData.time());
  const end = Number(hourlyData.timeEnd());
  const interval = hourlyData.interval();
  const length = (end - start) / interval;

  return {
    coordinates: {
      latitude: response.latitude(),
      longitude: response.longitude(),
      elevation: response.elevation(),
      utcOffsetSeconds,
    },
    hourly: {
      // hourlyData.time() returns real instants — do NOT add utcOffsetSeconds,
      // local date getters already render the correct wall-clock time
      time: Array.from(
        { length },
        (_, i) => new Date((start + i * interval+(isDashBoard?utcOffsetSeconds:0)) * 1000),
      ),
      // only include the variables actually requested — variables(i) maps to hourly[i] (request order)
      ...Object.fromEntries(
        hourly.map((name, i) => [
          name,
          hourlyData.variables(i)?.valuesArray() ?? null,
        ]),
      ),
    } as IAirQualityData['hourly'],
  };
};

export function useAirQuality(params: IAirQualityParams) {
  const hourlyKey = [...(params.hourly ?? ['pm10', 'pm2_5'])].sort();

  return useQuery({
    queryKey: ['air-quality', params.latitude, params.longitude, hourlyKey, params.start_date, params.end_date],
    queryFn: () => fetchAirQuality(params),
    staleTime: 10 * 60 * 1000,
    enabled: params.enabled !== false,
  });
}