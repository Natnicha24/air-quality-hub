import { formatDateTime } from "@/utils/format-date-time";

interface ICardHeader {
  time: Date;
}

export default function CardHeader({ time }: ICardHeader) {

  return (
    <div className="flex justify-between">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Daily ({formatDateTime(time)})
        </h3>
        <p className="mt-1 text-sm font-normal text-gray-500 dark:text-gray-400">
          Today PM10 and PM2.5
        </p>
      </div>
    </div>
  );
}
