import DataTable, { type IDataTableColumn } from "@/components/shared/data-table";
import type { IAirQualityData } from "@/pages/main/dashboard/hook/get-weather";
import { useMemo } from "react";    

interface IReportTable {
    data?: IAirQualityData;
    loading:boolean;
}

interface IReportRow {
    time: Date
    pm10: number | null
    pm2_5: number | null
    carbon_monoxide: number | null
    nitrogen_dioxide: number | null
    ozone: number | null
    carbon_dioxide: number | null
    dust: number | null
    uv_index: number | null
}

const fmtTime = (d: Date) =>
    `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`

const fmtValue = (v: number | null) =>
    v === null || Number.isNaN(v) ? "–" : v.toFixed(2)

const columns: IDataTableColumn<IReportRow>[] = [
    {
        header: "Time",
        render: (row) => (
            <span className="font-medium text-gray-800 dark:text-white/90">
                {fmtTime(row.time)}
            </span>
        ),
        className: 'text-start min-w-[200px]',
        sortKey: (row) => row.time.getTime(),
    },
    {
        header: "PM10",
        render: (row) => fmtValue(row.pm10),
        className: 'text-end',
        sortKey: (row) => row.pm10,
    },
    {
        header: "PM2.5",
        render: (row) => fmtValue(row.pm2_5),
        className: 'text-end',
        sortKey: (row) => row.pm2_5,
    },
    {
        header: "Carbon Monoxide",
        render: (row) => fmtValue(row.carbon_monoxide),
        className: 'text-end min-w-[150px]',
        sortKey: (row) => row.carbon_monoxide,
    },
    {
        header: "Nitrogen Dioxide",
        render: (row) => fmtValue(row.nitrogen_dioxide),
        className: 'text-end min-w-[150px]',
        sortKey: (row) => row.nitrogen_dioxide,
    },
    {
        header: "Ozone",
        render: (row) => fmtValue(row.ozone),
        className: 'text-end',
        sortKey: (row) => row.ozone,
    },
    {
        header: "Carbon Dioxide",
        render: (row) => fmtValue(row.carbon_dioxide),
        className: 'text-end',
        sortKey: (row) => row.carbon_dioxide,
    },
    {
        header: "Dust",
        render: (row) => fmtValue(row.dust),
        className: 'text-end',
        sortKey: (row) => row.dust,
    },
    {
        header: "UV Index",
        render: (row) => fmtValue(row.uv_index),
        className: 'text-end',
        sortKey: (row) => row.uv_index,
    },
]

function ReportTable({ data,loading }: IReportTable) {
    const rows = useMemo<IReportRow[]>(() => {
        const { time = [], pm10, pm2_5, carbon_monoxide, nitrogen_dioxide, ozone, carbon_dioxide, dust, uv_index } = data?.hourly ?? {}
        // map first (new array), then reverse -> newest readings on top
        return time
            .map((t, i) => ({
                time: t,
                pm10: pm10?.[i] ?? null,
                pm2_5: pm2_5?.[i] ?? null,
                carbon_monoxide: carbon_monoxide?.[i] ?? null,
                nitrogen_dioxide: nitrogen_dioxide?.[i] ?? null,
                ozone: ozone?.[i] ?? null,
                carbon_dioxide: carbon_dioxide?.[i] ?? null,
                dust: dust?.[i] ?? null,
                uv_index: uv_index?.[i] ?? null,
            }))
            .reverse()
    }, [data])
    
    return (
        <DataTable
            columns={columns}
            rows={rows}
            rowKey={(row) => row.time.getTime()}
            loading={loading}
        />
    )
}

export default ReportTable