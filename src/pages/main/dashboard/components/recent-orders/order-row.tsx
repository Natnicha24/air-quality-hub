import { TableCell, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/utils/format-date-time";

export interface RankingRow {
  time: Date;
  pm10: number | null;
  pm2_5: number;
}

export interface OrderRowProps {
  row: RankingRow;
}

const fmt = (v: number | null) => (v === null ? "–" : v.toFixed(1));

export default function OrderRow({ row }: OrderRowProps) {
  return (
    <TableRow>
      <TableCell className="py-3">
        <p className="text-sm font-medium text-gray-800 dark:text-white/90">
          {formatDateTime(row.time)}
        </p>
      </TableCell>
      <TableCell className="py-3 text-sm text-right text-gray-500 dark:text-gray-400">
        {fmt(row.pm10)}
      </TableCell>
      <TableCell className="py-3 text-sm text-right text-gray-500 dark:text-gray-400">
        {fmt(row.pm2_5)}
      </TableCell>
    </TableRow>
  );
}
