import { PageMeta } from "@/components/shared/page-meta";
import ReportFilterCard from "./components/report-filter-card";
import { type IProvinceCoord } from "../dashboard/const/th_province";
import { useState } from "react";
import { useAirQuality } from "../dashboard/hook/get-weather";
import ReportTable from "./components/report-table";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ReportPage() {
  const [province, setProvince] = useState<IProvinceCoord | null>(null);
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");

  const { data, isLoading } = useAirQuality({
    latitude: province?.latitude || 0,
    longitude: province?.longitude || 0,
    hourly: ['pm10', 'pm2_5', 'carbon_monoxide', 'nitrogen_dioxide', 'ozone', 'carbon_dioxide', 'dust', 'uv_index'],
    start_date: from,
    end_date: to,
    past_days: 1,
    forecast_days: 0,
    enabled: !!province && !!from.trim() && !!to.trim(),
  })

  const ShowReportTable = () => {
    if (!province || !from.trim() || !to.trim()) {
      return (
        <Card>
          <p className='text-center text-gray-500'>Please fill filter data and click Search</p>
        </Card>
      );
    }
    return <ReportTable data={data} loading={isLoading} />;
  }

  return (
    <div>
      <PageMeta
        title="React.js Form Elements Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Form Elements  Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <div className='space-y-5'>
        <ReportFilterCard
          province={province!}
          setProvince={setProvince}
          from={from}
          setFrom={setFrom}
          to={to}
          setTo={setTo}
        />
        <div className="flex justify-end">
          <Button variant="outline" className='bg-white hover:bg-yellow-200' disabled={!data}>
            Download CSV
          </Button>
        </div>
        <ShowReportTable />
      </div>
    </div>
  );
}
