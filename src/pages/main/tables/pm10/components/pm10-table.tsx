import DataTable, { type IDataTableColumn } from "@/components/shared/data-table";
import type { IAirQualityData } from "@/pages/main/dashboard/hook/get-weather";
import { useMemo } from "react";
import Pm10BadgeStatus from "./pm10-badge-status";

interface IPm10Table {
    data?: IAirQualityData;
    loading:boolean;
}

interface Pm10Row {
    time: Date
    pm10: number | null
}

const fmtTime = (d: Date) =>
    `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`

const fmtValue = (v: number | null) =>
    v === null || Number.isNaN(v) ? "–" : v.toFixed(2)

const columns: IDataTableColumn<Pm10Row>[] = [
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
        header: "PM10",
        render: (row) => fmtValue(row.pm10),
        className: 'text-end',
        sortKey: (row) => row.pm10,
    },
    {
        header: "Status",
        render: (row) => Pm10BadgeStatus({pm10: row.pm10}),
        className: 'text-end',
        sortKey: (row) => row.pm10,
    },
]

function Pm10Table({ data,loading }: IPm10Table) {
    const rows = useMemo<Pm10Row[]>(() => {
        const { time = [], pm10} = data?.hourly ?? {}
        // map first (new array), then reverse -> newest readings on top
        return time
            .map((t, i) => ({
                time: t,
                pm10: pm10?.[i] ?? null,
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

export default Pm10Table