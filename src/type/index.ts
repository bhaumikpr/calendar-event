export type Generated = {
  events: { start: Date; end: Date; title: string }[];
  dataByDate: Record<string, { category: string; value: number }[]>;
};