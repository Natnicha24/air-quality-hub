import DataTable, { type IDataTableColumn } from "@/components/shared/data-table";
import type { IAirQualityData } from "@/pages/main/dashboard/hook/get-weather";
import { useMemo } from "react";
import { fmtTime } from "@/utils/format-date-time";

interface ILocationTable {
    data?: IAirQualityData;
    loading: boolean;
}

interface LocationRow {
    time: Date
    pm10: number | null
    pm2_5: number | null
}

const fmtValue = (v: number | null) =>
    v === null || Number.isNaN(v) ? "–" : v.toFixed(2)

const columns: IDataTableColumn<LocationRow>[] = [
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
        header: "PM10",
        render: (row) => fmtValue(row.pm10),
        className: 'text-end',
        sortKey: (row) => row.pm10,
    },

]

function LocationTable({ data, loading }: ILocationTable) {
    const rows = useMemo<LocationRow[]>(() => {
        const { time = [], pm10, pm2_5 } = data?.hourly ?? {}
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

export default LocationTable