import { PageMeta } from "@/components/shared/page-meta";
import { formatDateTime } from "@/utils/format-date-time";
import { useState } from "react";
import { type IProvinceCoord } from "../dashboard/const/th_province";
import { useAirQuality } from "../dashboard/hook/get-weather";
import CompareTable from "./components/compare-table";
import SearchCompare from "./components/search-compare";

export default function ComparePage() {
  const [firstValue, setFirstValue] = useState<IProvinceCoord | null>(null);
  const [secondValue, setSecondValue] = useState<IProvinceCoord | null>(null);

  const { data: firstCities, isLoading: firstLoading } = useAirQuality({
    latitude: firstValue?.latitude || 0,
    longitude: firstValue?.longitude || 0,
    hourly: ['pm10', 'pm2_5', 'carbon_monoxide', 'nitrogen_dioxide', 'ozone', 'carbon_dioxide', 'dust', 'uv_index'],
    past_days: 1,
    forecast_days: 0,
    isDashBoard: true,
    enabled: !!firstValue && !!secondValue
  });

  const { data: secondCities, isLoading: secondLoading } = useAirQuality({
    latitude: secondValue?.latitude || 0,
    longitude: secondValue?.longitude || 0,
    hourly: ['pm10', 'pm2_5', 'carbon_monoxide', 'nitrogen_dioxide', 'ozone', 'carbon_dioxide', 'dust', 'uv_index'],
    past_days: 1,
    forecast_days: 0,
    isDashBoard: true,
    enabled: !!firstValue && !!secondValue
  });

  return (
    <div>
      <PageMeta
        title="React.js Profile Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Profile Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <div className="space-y-5">
        <SearchCompare firstValue={firstValue} setFirstValue={setFirstValue} secondValue={secondValue} setSecondValue={setSecondValue} />
        <div className='text-end text-gray-500 w-full'>{formatDateTime(firstCities?.hourly.time[firstCities?.hourly.time.length - 1] || new Date())}</div>
        <CompareTable
          firstCity={firstCities}
          secondCity={secondCities}
          firstName={firstValue?.nameEn}
          secondName={secondValue?.nameEn}
          loading={firstLoading || secondLoading}
        />
      </div>
    </div>
  );
}
