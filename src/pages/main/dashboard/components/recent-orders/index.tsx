import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDateTime } from "@/utils/format-date-time";
import type { IAirQualityData } from "../../hook/get-weather";
import OrderRow, { type RankingRow } from "./order-row";

interface IRecentOrders {
  data?: IAirQualityData
}

export default function RankingOrders({ data }: IRecentOrders) {

  const { time = [], pm10, pm2_5 } = data?.hourly ?? {};

  const ranking: RankingRow[] = time
    .map((t, i) => ({ time: t, pm10: pm10?.[i] ?? null, pm2_5: pm2_5?.[i] ?? null }))
    .filter((row): row is RankingRow => row.pm2_5 !== null)
    .sort((a, b) => b.pm2_5 - a.pm2_5)
    .slice(0, 5);

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pt-4 pb-3 sm:px-6 dark:border-gray-800 dark:bg-white/3">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Top 5 Highest Hours - Weekly
          </h3>
        </div>
      </div>
      <div className="max-w-full overflow-x-auto">
        <Table>
          {/* Table Header */}
          <TableHeader className="border-y border-gray-100 dark:border-gray-800">
            <TableRow>
              <TableCell
                isHeader
                className="py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Time
              </TableCell>
              <TableCell
                isHeader
                className="py-3 text-end text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                PM10
              </TableCell>
              <TableCell
                isHeader
                className="py-3 text-end text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                PM2.5
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {ranking.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="py-6 text-center text-sm text-gray-500 dark:text-gray-400"
                >
                  Loading…
                </TableCell>
              </TableRow>
            ) : (
              ranking.map((row) => (
                <OrderRow key={formatDateTime(row.time)} row={row} />
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
