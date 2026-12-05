/** Pure slot generation. No database access, so it is easy to test. Dubai has no daylight saving (UTC+4). */
export const DUBAI_OFFSET_HOURS = 4;

export interface Interval {
  start: Date;
  end: Date;
}
export interface TechnicianBusy {
  id: string;
  busy: Interval[];
}
export interface Slot {
  start: string; // ISO UTC
  end: string;
  availableTechnicians: number;
}
export interface SlotConfig {
  /** YYYY-MM-DD in Dubai local time */
  date: string;
  openHour: number;
  closeHour: number;
  stepMin: number;
  durationMin: number;
  technicians: TechnicianBusy[];
  now: Date;
}

export const overlaps = (a: Interval, b: Interval) => a.start < b.end && b.start < a.end;

/** Local Dubai wall-clock time to a UTC Date. */
export function dubaiToUtc(date: string, hour: number, minute = 0): Date {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, hour - DUBAI_OFFSET_HOURS, minute));
}

export function generateSlots(cfg: SlotConfig): Slot[] {
  if (cfg.stepMin <= 0 || cfg.durationMin <= 0 || cfg.closeHour <= cfg.openHour) return [];
  const dayEnd = dubaiToUtc(cfg.date, cfg.closeHour);
  const out: Slot[] = [];
  for (let start = dubaiToUtc(cfg.date, cfg.openHour); ; start = new Date(start.getTime() + cfg.stepMin * 60_000)) {
    const end = new Date(start.getTime() + cfg.durationMin * 60_000);
    if (end > dayEnd) break;
    if (start <= cfg.now) continue;
    const free = cfg.technicians.filter((t) => !t.busy.some((b) => overlaps({ start, end }, b))).length;
    if (free > 0) out.push({ start: start.toISOString(), end: end.toISOString(), availableTechnicians: free });
  }
  return out;
}
