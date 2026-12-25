import LoadingPage from "@/components/shared/loading-page";
import { PageMeta } from "@/components/shared/page-meta";
import { useState } from "react";
import DailyAirQuality from "./components/daily-air-quality";
import RankingOrders from "./components/recent-orders";
import SearchDropDown from "./components/search-drop-down";
import StatisticsChart from "./components/statistics-chart";
import { THAILAND_PROVINCE_COORDS, type IProvinceCoord } from "./const/th_province";
import { useAirQuality } from "./hook/get-weather";

export default function DashBoardPage() {
  const [value, setValue] = useState<IProvinceCoord>(THAILAND_PROVINCE_COORDS[0]);

  const { data } = useAirQuality({
    latitude: value.latitude,
    longitude: value.longitude,
    hourly: ['pm10', 'pm2_5'],
    past_days: 7,
    forecast_days: 0,
    isDashBoard:true
  });
  const pm10Series = data?.hourly?.pm10;
  const pm25Series = data?.hourly?.pm2_5;
  const latestPm10 = pm10Series?.[pm10Series.length - 1];
  const latestPm2_5 = pm25Series?.[pm25Series.length - 1];
console.log(data)
  return (
    <>
      <PageMeta
        title="Air Quality Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is Air Quality Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6">
          <SearchDropDown value={value} setValue={setValue} />
        </div>

        {data ? (
          <>
            <div className="col-span-12 xl:col-span-7">
              <DailyAirQuality
                data={{
                  pm10: parseFloat(latestPm10?.toFixed(2) ?? "0"),
                  pm2_5: parseFloat(latestPm2_5?.toFixed(2) ?? "0")
                }}
                time={new Date(data.hourly.time[data.hourly.time.length - 1])} />
            </div>

            <div className="col-span-12 xl:col-span-5">
              <RankingOrders data={data} />
            </div>

            <div className="col-span-12">
              <StatisticsChart data={data} />
            </div>
          </>
        )
          : <LoadingPage />
        }

      </div>
    </>
  );
}
