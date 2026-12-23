import { PageMeta } from "@/components/shared/page-meta";
import { useState } from "react";
import DailyAirQuality from "./components/daily-air-quality";
import DemographicCard from "./components/demographic-card";
import RankingOrders from "./components/recent-orders";
import SearchDropDown from "./components/search-drop-down";
import StatisticsChart from "./components/statistics-chart";
import { THAILAND_PROVINCE_COORDS, type IProvinceCoord } from "./const/th_province";
import { useAirQuality } from "./hook/get-weather";
import LoadingPage from "@/components/shared/loading-page";

export default function EcommercePage() {
  const [value, setValue] = useState<IProvinceCoord>(THAILAND_PROVINCE_COORDS[0]);

  const { data } = useAirQuality({
    latitude: value.latitude,
    longitude: value.longitude,
    hourly: ['pm10', 'pm2_5'],
    past_days: 7,
    forecast_days: 0,
  });
  console.log(data);

  return (
    <>
      <PageMeta
        title="React.js Ecommerce Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6">
          <SearchDropDown value={value} setValue={setValue} />
        </div>

        {data ? (
          <>
            <div className="col-span-12 xl:col-span-7">
              <DailyAirQuality data={{ pm10: parseFloat(data?.hourly?.pm10?.[0].toFixed(2) || "0"), pm2_5: parseFloat(data?.hourly?.pm2_5?.[0].toFixed(2) || "0") }} />
            </div>

            <div className="col-span-12 xl:col-span-5">
              <RankingOrders data={data} />
            </div>

            {/* <div className="col-span-12 xl:col-span-4">
          <StatisticsChart />
        </div> */}

            <div className="col-span-12">
              <StatisticsChart />
            </div>

            <div className="col-span-12 xl:col-span-5">
              <DemographicCard />
            </div>

            {/* <div className="col-span-12 xl:col-span-7">
          <RecentOrders />
        </div> */}
          </>
        )
          : <LoadingPage />
        }

      </div>
    </>
  );
}
