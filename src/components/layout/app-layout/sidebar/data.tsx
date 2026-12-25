import {
  BoxIcon,
  LayoutGridIcon,
  PieChartIcon,
  PluginIcon
} from "@/icons";
import { Cloud, FileSpreadsheet, LocateIcon, Scale } from "lucide-react";
import type { NavItem } from "./types";

export const navItems: NavItem[] = [
  {
    icon: <LayoutGridIcon className="size-6" />,
    key: "dashboard",
    path: "/"
  },
  {
    key: "airQuality",
    icon: <Cloud className="size-6" />,
    subItems: [
      { key: "pm10", path: "/pm10", pro: false },
      { key: "pm2_5", path: "/pm2_5", pro: false },
    ],
  },
  {
    icon: <Scale className="size-6" />,
    key: "compare",
    path: "/compare",
  },
  {
    key: "report",
    icon: <FileSpreadsheet className="size-6" />,
    path: "/report"
  },
  {
    key: "location",
    icon: <LocateIcon className="size-6" />,
    path: "/location"
  },
];

export const othersItems: NavItem[] = [
  {
    icon: <PieChartIcon className="size-6" />,
    key: "charts",
    subItems: [
      { key: "lineChart", path: "/line-chart", pro: false },
      { key: "barChart", path: "/bar-chart", pro: false },
    ],
  },
  {
    icon: <BoxIcon className="size-6" />,
    key: "uiElements",
    subItems: [
      { key: "alerts", path: "/alerts" },
      { key: "avatar", path: "/avatars" },
      { key: "badge", path: "/badge" },
      { key: "buttons", path: "/buttons" },
      { key: "images", path: "/images" },
      { key: "videos", path: "/videos" },
    ],
  },
  {
    icon: <PluginIcon className="size-6" />,
    key: "authentication",
    subItems: [
      { key: "signIn", path: "/signin", pro: false },
      { key: "signUp", path: "/signup", pro: false },
    ],
  },
];

export const supportItems: NavItem[] = [];
