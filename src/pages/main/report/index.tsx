import { PageMeta } from "@/components/shared/page-meta";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { exportAirPollutionReportCsv, type IAirPollutionReportCsvRow } from "@/utils/exportAirPollutionReportCsv";
import { useState } from "react";
import { type IProvinceCoord } from "../dashboard/const/th_province";
import { useAirQuality } from "../dashboard/hook/get-weather";
import ReportFilterCard from "./components/report-filter-card";
import ReportTable from "./components/report-table";

export default function ReportPage() {
  const [province, setProvince] = useState<IProvinceCoord | null>(null);
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const formatCsvTime = (raw: Date | string) => {
    const d = raw instanceof Date ? raw : new Date(raw);
    if (Number.isNaN(d.getTime())) return String(raw);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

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

  const buildCsvRows = (): IAirPollutionReportCsvRow[] => {
    const hourly = data?.hourly;
    if (!hourly?.time?.length) return [];

    return hourly.time
      .map((t, i) => ({
        time: formatCsvTime(t),
        pm2_5: hourly.pm2_5?.[i] ?? null,
        pm10: hourly.pm10?.[i] ?? null,
        carbon_monoxide: hourly.carbon_monoxide?.[i] ?? null,
        nitrogen_dioxide: hourly.nitrogen_dioxide?.[i] ?? null,
        ozone: hourly.ozone?.[i] ?? null,
        carbon_dioxide: hourly.carbon_dioxide?.[i] ?? null,
        dust: hourly.dust?.[i] ?? null,
        uv_index: hourly.uv_index?.[i] ?? null,
      }))
      .reverse();
  };

  const handleDownloadCsv = () => {
    setIsExporting(true);
    const csvRows = buildCsvRows();
    if (!csvRows.length) return;

    const safeProvince = (province?.nameEn || "report")
      .trim()
      .replace(/\s+/g, "-")
      .toLowerCase();
    try {
      exportAirPollutionReportCsv(
        csvRows,
        `air-quality-${safeProvince}-${from || "start"}-${to || "end"}.csv`,
      );
    } catch (error) {
      console.error("Failed to export CSV:", error);
    } finally {
      setIsExporting(false);
    }
  }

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
          <Button
            variant="outline" className='bg-white hover:bg-yellow-100'
            disabled={!data||isExporting}
            onClick={handleDownloadCsv}
          >
            {isExporting ? "Loading..." : "Download CSV"}
          </Button>
        </div>
        <ShowReportTable />
      </div>
    </div>
  );
}
