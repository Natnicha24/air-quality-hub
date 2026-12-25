import type { IAirQualityData } from "../../hook/get-weather";

export type StatisticTab = "overview" | "PM10" | "PM2.5";

export const getLast7DayLabels = (): string[] => {
  const today = new Date();

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
  });
};

export const getStatisticsSeries = (
  tab: StatisticTab,
  _dateRangeFactor: number = 1,
  data?: IAirQualityData,
) => {
  const toDailyMeans = (
    arr: Float32Array | null | undefined,
  ): (number | null)[] => {
    const sums = new Map<string, { sum: number; count: number }>();

    data?.hourly.time.forEach((t, i) => {
      const v = arr?.[i];
      if (v === undefined || Number.isNaN(v)) return;

      const key = `${String(t.getDate()).padStart(2, "0")}/${String(
        t.getMonth() + 1,
      ).padStart(2, "0")}`;
      const entry = sums.get(key) ?? { sum: 0, count: 0 };
      entry.sum += v;
      entry.count += 1;
      sums.set(key, entry);
    });

    return getLast7DayLabels().map((label) => {
      const entry = sums.get(label);
      return entry ? Number((entry.sum / entry.count).toFixed(2)) : null;
    });
  };

  const pm10Data = toDailyMeans(data?.hourly.pm10);
  const pm25Data = toDailyMeans(data?.hourly.pm2_5);

  switch (tab) {
    case "PM10":
      return [
        {
          name: "PM10",
          data: pm10Data,
        },
      ];
    case "PM2.5":
      return [
        {
          name: "PM2.5",
          data: pm25Data,
        },
      ];
    case "overview":
    default:
      return [
        {
          name: "PM10",
          data: pm10Data,
        },
        {
          name: "PM2.5",
          data: pm25Data,
        },
      ];
  }
};
