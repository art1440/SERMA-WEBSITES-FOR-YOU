/** Local open/closed helper for demo hour pills. Hours are written as "9am – 7pm". */

function parseClock(raw: string): number | null {
  const trimmed = raw.trim().toLowerCase();
  if (trimmed === "noon" || trimmed === "12 noon") return 12 * 60;
  if (trimmed === "midnight") return 24 * 60;
  const m = trimmed.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/);
  if (!m) {
    const hm = raw.trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!hm) return null;
    return Number(hm[1]) * 60 + Number(hm[2]);
  }
  let h = Number(m[1]);
  const min = Number(m[2] ?? 0);
  const ap = m[3];
  if (ap === "pm" && h < 12) h += 12;
  if (ap === "am" && h === 12) h = 0;
  return h * 60 + min;
}

export function parseRange(time: string): { start: number; end: number } | null {
  const parts = time.split(/[–-]/).map((p) => p.trim());
  if (parts.length !== 2) return null;
  const start = parseClock(parts[0].replace(".", ""));
  let end = parseClock(parts[1].replace(".", ""));
  if (start == null || end == null) return null;
  if (end === 0) end = 24 * 60;
  return { start, end };
}

const DAY_INDEX: Record<string, number> = {
  sunday: 0,
  sun: 0,
  monday: 1,
  mon: 1,
  tuesday: 2,
  tue: 2,
  wednesday: 3,
  wed: 3,
  thursday: 4,
  thu: 4,
  friday: 5,
  fri: 5,
  saturday: 6,
  sat: 6,
};

function daysCovered(label: string): number[] {
  const lower = label.toLowerCase().replace(/\./g, "");
  const hits = Object.entries(DAY_INDEX)
    .map(([name, n]) => ({ n, at: lower.indexOf(name) }))
    .filter((hit) => hit.at >= 0)
    .sort((a, b) => a.at - b.at);
  const found: number[] = [];
  for (const hit of hits) {
    if (!found.includes(hit.n)) found.push(hit.n);
  }
  if (found.length >= 2 && /to|–|-|a /.test(lower)) {
    const start = found[0];
    const end = found[found.length - 1];
    const out: number[] = [];
    let d = start;
    for (let i = 0; i < 7; i++) {
      out.push(d);
      if (d === end) break;
      d = (d + 1) % 7;
    }
    return out;
  }
  return found;
}

export function hoursForToday(
  hours: { days: string; time: string }[],
  now = new Date(),
): { open: boolean; todayLabel: string | null } {
  const today = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  let fallback: { open: boolean; todayLabel: string | null } = { open: false, todayLabel: null };
  for (const row of hours) {
    if (!daysCovered(row.days).includes(today)) continue;
    const range = parseRange(row.time);
    if (!range) return { open: false, todayLabel: row.time };
    const open = range.end > range.start ? minutes >= range.start && minutes < range.end : minutes >= range.start || minutes < range.end;
    if (open) return { open, todayLabel: row.time };
    fallback = { open, todayLabel: row.time };
  }
  return fallback;
}

export function upcomingDays(count = 6, now = new Date()): Date[] {
  const out: Date[] = [];
  const cursor = new Date(now);
  cursor.setHours(12, 0, 0, 0);
  while (out.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    out.push(new Date(cursor));
  }
  return out;
}

export const TIME_SLOTS = ["9:00", "10:00", "11:00", "1:00", "2:30", "4:00", "5:30"];
