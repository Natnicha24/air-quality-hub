import { useTheme } from "@/contexts";
import type { ApexOptions } from "apexcharts";
import ReactApexChart from "react-apexcharts";
import CardHeader from "./card-header";

interface IDailyAirQuality {
  data: {
    pm10: number;
    pm2_5: number;
  };
  time: Date;
}

export default function DailyAirQuality({ data, time = new Date() }: IDailyAirQuality) {
  const { theme } = useTheme();

  console.log("pm10", data.pm10);
  console.log("pm2.5", data.pm2_5);

  const series10 = [data.pm10];
  const series2_5 = [data.pm2_5];
  const options: ApexOptions = {
    colors: ["#9CB9FF"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "radialBar",
      height: 330,
      sparkline: {
        enabled: true,
      },
    },
    plotOptions: {
      radialBar: {
        startAngle: -90,
        endAngle: 90,
        hollow: {
          size: "80%",
        },
        track: {
          background: theme === "dark" ? "#1E2640" : "#E4E7EC",
          strokeWidth: "100%",
          margin: 5, // margin is in pixels
        },
        dataLabels: {
          name: {
            show: false,
          },
          value: {
            fontSize: "36px",
            fontWeight: "600",
            offsetY: -35,
            color: theme === "dark" ? "#FFFFFF" : "#1D2939",
            formatter: function (val: number) {
              return val.toFixed(2);
            },
          },
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "horizontal",
        shadeIntensity: 0.5,
        gradientToColors: ["#465FFF"],
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: "#9CB9FF",
            opacity: 1,
          },
          {
            offset: 100,
            color: "#465FFF",
            opacity: 1,
          },
        ],
      },
    },
    stroke: {
      lineCap: "round",
    },
    labels: ["Progress"],
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/3">
      <div className="shadow-default flex flex-1 flex-col justify-between rounded-2xl bg-white px-5 pt-5 pb-5 sm:px-6 sm:pt-6 sm:pb-11 dark:bg-gray-900">
        <CardHeader time={time} />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 h-full items-center">
          <div>
            <div className="relative">
              <div className="max-h-45 overflow-hidden" id="chartDarkStyle">
                <ReactApexChart
                  options={options}
                  series={series10}
                  type="radialBar"
                  height={330}
                />
              </div>

              <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600 dark:bg-green-500/15 dark:text-green-500">
                PM10
              </span>
            </div>
          </div>
          <div>
            <div className="relative">
              <div className="max-h-45 overflow-hidden" id="chartDarkStyle">
                <ReactApexChart
                  options={options}
                  series={series2_5}
                  type="radialBar"
                  height={330}
                />
              </div>

              <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600 dark:bg-green-500/15 dark:text-green-500">
                PM2.5
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
