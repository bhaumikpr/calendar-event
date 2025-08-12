import { dummyData } from "../data/sampleData";
import { type DataPoint, type Generated } from "../type";

function parseDDMMYYYY(key: string): Date | null {
  const m = key.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (!m) return null;
  const [, dd, mm, yyyy] = m;
  const d = new Date(Number(yyyy), Number(mm) - 1, Number(dd), 9, 0, 0);
  return isNaN(d.getTime()) ? null : d;
}

export function generateSample(): Generated {
  const dataByDate: Generated['dataByDate'] = {};
  const events: Generated['events'] = [];

  for (const [key, arr] of Object.entries(dummyData)) {
    const date = parseDDMMYYYY(key);
    if (!date) continue;

    const dayData = arr.map((o) => {
      const [category, value] = Object.entries(o)[0];
      return { category, value } as { category: string; value: number };
    });

    dataByDate[key] = dayData;

    const start = new Date(date);
    const end = new Date(date);
    end.setHours(start.getHours() + 1);
    events.push({ start, end, title: `Data: ${dayData.length} items` });
  }

  return { events, dataByDate };
}

export function dateKey(d: Date): string {
  const day = String(d.getDate()).padStart(2, '0');
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const y = d.getFullYear();
  return `${day}-${m}-${y}`; 
}

export function formatForChartJs(dayData: Generated['dataByDate'][string]): DataPoint[] {
  const colors = ['#4ade80', '#60a5fa', '#fbbf24', '#f87171'];

  return dayData.map((item, index) => ({
    label: item.category,
    value: item.value,
    color: colors[index % colors.length] // cycle colors if more than 4
  }));
}