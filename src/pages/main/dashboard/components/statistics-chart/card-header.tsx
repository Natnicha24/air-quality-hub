import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { cn } from "@/utils";
import flatpickr from "flatpickr";
import { useEffect, useRef } from "react";
import type { StatisticTab } from "./data";

interface CardHeaderProps {
  selectedTab: StatisticTab;
  onTabChange: (tab: StatisticTab) => void;
  onDateRangeChange: (dates: [Date, Date]) => void;
}

const tabs: StatisticTab[] = ["overview", "PM10", "PM2.5"];

const toDDMMYYYY = (d: Date) =>
  `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;

export default function CardHeader({
  selectedTab,
  onTabChange,
  onDateRangeChange,
}: CardHeaderProps) {
  const datePickerRef = useRef<HTMLInputElement>(null);

  const now = new Date();
  const weekAgo = new Date();
  weekAgo.setDate(now.getDate() - 7);

  useEffect(() => {
    if (!datePickerRef.current) return;

    const today = new Date();
    const startDate = new Date();
    startDate.setDate(today.getDate() - 7);

    const fp = flatpickr(datePickerRef.current, {
      mode: "range",
      static: true,
      monthSelectorType: "static",
      dateFormat: "d M",
      defaultDate: [startDate, today],
      clickOpens: true,
      prevArrow:
        '<svg class="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 15L7.5 10L12.5 5" stroke="" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      nextArrow:
        '<svg class="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.5 15L12.5 10L7.5 5" stroke="" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      onChange: (selectedDates: Date[]) => {
        if (selectedDates.length === 2) {
          onDateRangeChange([selectedDates[0], selectedDates[1]]);
        }
      },
    });

    return () => {
      if (!Array.isArray(fp)) {
        fp.destroy();
      }
    };
  }, [onDateRangeChange]);

  return (
    <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Daily Average PM2.5 & PM10 (7 Days)
        </h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Mean of hourly readings per day หรือ Averaged from hourly data
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:justify-end">
        <ButtonGroup className="gap-0.5 rounded-lg bg-gray-100 p-0.5 *:data-slot:rounded-md! dark:bg-gray-900">
          {tabs.map((tab) => (
            <Button
              key={tab}
              variant="ghost"
              size="sm"
              onClick={() => onTabChange(tab)}
              className={cn(
                "h-8 px-3 text-sm font-medium transition-colors",
                selectedTab === tab
                  ? "bg-white text-gray-900 shadow-theme-xs hover:bg-white hover:text-gray-900 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-800 dark:hover:text-white"
                  : "text-gray-500 hover:bg-transparent hover:text-gray-900 dark:text-gray-400 dark:hover:bg-transparent dark:hover:text-white",
              )}
            >
              {tab}
            </Button>
          ))}
        </ButtonGroup>

        <div className="relative inline-flex items-center text-sm text-gray-500 dark:text-gray-400">
          {toDDMMYYYY(weekAgo)}-{toDDMMYYYY(now)}
        </div>
      </div>
    </div>
  );
}
