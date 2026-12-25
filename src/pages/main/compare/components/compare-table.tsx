import DataTable, { type IDataTableColumn } from "@/components/shared/data-table";
import { Card } from "@/components/ui/card";
import type { IAirQualityData } from "@/pages/main/dashboard/hook/get-weather";
import { useMemo } from "react";

interface ICompareTable {
    firstCity?: IAirQualityData;
    secondCity?: IAirQualityData;
    firstName?: string;
    secondName?: string;
    loading: boolean;
}

interface CompareRow {
    pollutant: string
    first: number | null
    second: number | null
}

const POLLUTANTS = [
    { key: 'pm10', label: 'PM10' },
    { key: 'pm2_5', label: 'PM2.5' },
    { key: 'carbon_monoxide', label: 'Carbon Monoxide' },
    { key: 'nitrogen_dioxide', label: 'Nitrogen Dioxide' },
    { key: 'ozone', label: 'Ozone' },
    { key: 'carbon_dioxide', label: 'Carbon Dioxide' },
    { key: 'dust', label: 'Dust' },
    { key: 'uv_index', label: 'UV Index' },
] as const;

const fmtValue = (v: number | null) =>
    v === null || Number.isNaN(v) ? "–" : v.toFixed(2)

// latest non-null reading in an hourly series (walk back from the end)
const latest = (arr: Float32Array | null | undefined): number | null => {
    if (!arr) return null
    for (let i = arr.length - 1; i >= 0; i--) {
        const v = arr[i]
        if (!Number.isNaN(v)) return v
    }
    return null
}

function CompareTable({ firstCity, secondCity, firstName, secondName, loading }: ICompareTable) {
    const columns: IDataTableColumn<CompareRow>[] = [
        {
            header: "Pollution",
            render: (row) => (
                <span className="font-medium text-gray-800 dark:text-white/90">
                    {row.pollutant}
                </span>
            ),
            className: 'text-start',
            sortKey: (row) => row.pollutant,
        },
        {
            header: firstName ?? "City 1",
            render: (row) => fmtValue(row.first),
            className: 'text-end',
            sortKey: (row) => row.first,
        },
        {
            header: secondName ?? "City 2",
            render: (row) => fmtValue(row.second),
            className: 'text-end',
            sortKey: (row) => row.second,
        },
    ]

    const rows = useMemo<CompareRow[]>(() =>
        POLLUTANTS.map(({ key, label }) => ({
            pollutant: label,
            first: latest(firstCity?.hourly?.[key]),
            second: latest(secondCity?.hourly?.[key]),
        })), [firstCity, secondCity])

    if (!firstName||!secondName) {
        return (
            <Card>
                <div className="p-4 text-center">
                    <p className="text-gray-500">Please Select Cities and click Compare</p>
                </div>
            </Card>
        )
    }

    return (
        <DataTable
            columns={columns}
            rows={rows}
            rowKey={(row) => row.pollutant}
            loading={loading}
            showPagination={false}
        />
    )
}

export default CompareTable