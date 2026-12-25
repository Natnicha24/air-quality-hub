export interface IAirPollutionReportCsvRow {
  time: string;
  pm2_5?: number | null;
  pm10?: number | null;
  carbon_monoxide?: number | null;
  nitrogen_dioxide?: number | null;
  ozone?: number | null;
  carbon_dioxide?: number | null;
  dust?: number | null;
  uv_index?: number | null;
}

const formatCsvCell = (value: string | number | null | undefined): string => {
  if (value === null || value === undefined) return '';
  if (typeof value === 'number' && Number.isNaN(value)) return '';

  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

// Emits a ="..." text-formula cell: Excel keeps the value as literal text
// instead of auto-parsing it as datetime (which shows #### in narrow columns)
const asTextCell = (value: string): string =>
  `"="""${value.replace(/"/g, '""')}"""`;

export function exportAirPollutionReportCsv(
  rows: IAirPollutionReportCsvRow[],
  fileName = 'air-quality.csv',
) {
  const headers = [
    'Time',
    'PM2.5 (µg/m³)',
    'PM10 (µg/m³)',
    'CO',
    'NO2',
    'O3',
    'CO2',
    'Dust',
    'UV Index',
  ];

  const lines = [
    headers.map(formatCsvCell).join(','),
    ...rows.map((row) =>
      [
        asTextCell(row.time), // already fully CSV-escaped — skip formatCsvCell
        ...[
          row.pm2_5,
          row.pm10,
          row.carbon_monoxide,
          row.nitrogen_dioxide,
          row.ozone,
          row.carbon_dioxide,
          row.dust,
          row.uv_index,
        ].map(formatCsvCell),
      ].join(','),
    ),
  ];

  // \uFEFF (UTF-8 BOM) ช่วยให้ Excel เปิดภาษาไทยไม่เพี้ยน
  const csvContent = '\uFEFF' + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName.endsWith('.csv') ? fileName : `${fileName}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}