import DataTable, { type IDataTableColumn } from "@/components/shared/data-table";
import type { IAirQualityData } from "@/pages/main/dashboard/hook/get-weather";
import { useMemo } from "react";
import Pm2_5BadgeStatus from "./pm2_5-badge-status";

interface IPm2_5Table {
    data?: IAirQualityData;
    loading:boolean;
}

interface Pm25Row {
    time: Date
    pm10: number | null
    pm2_5: number | null
}

const fmtTime = (d: Date) =>
    `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`

const fmtValue = (v: number | null) =>
    v === null || Number.isNaN(v) ? "–" : v.toFixed(2)

const columns: IDataTableColumn<Pm25Row>[] = [
    {
        header: "Time",
        render: (row) => (
            <span className="font-medium text-gray-800 dark:text-white/90">
                {fmtTime(row.time)}
            </span>
        ),
        className: 'text-start',
        sortKey: (row) => row.time.getTime(),
    },
    {
        header: "PM2.5",
        render: (row) => fmtValue(row.pm2_5),
        className: 'text-end',
        sortKey: (row) => row.pm2_5,
    },
    {
        header: "Status",
        render: (row) => <Pm2_5BadgeStatus pm2_5={row.pm2_5 ?? 0} />,
        className: 'text-end',
        sortKey: (row) => row.pm2_5,
    },
]

function Pm2_5Table({ data,loading }: IPm2_5Table) {
    const rows = useMemo<Pm25Row[]>(() => {
        const { time = [],pm10, pm2_5 } = data?.hourly ?? {}
        // map first (new array), then reverse -> newest readings on top
        return time
            .map((t, i) => ({
                time: t,
                pm10: pm10?.[i] ?? null,
                pm2_5: pm2_5?.[i] ?? null,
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

export default Pm2_5Table