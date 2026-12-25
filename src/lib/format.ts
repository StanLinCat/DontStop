const tz = 'Asia/Taipei';

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('zh-TW', {
    timeZone: tz,
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(date);
}

export function formatShortDate(date: Date) {
  return new Intl.DateTimeFormat('zh-TW', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/**
 * 還沒結束的活動 → 算「近期演出」。網站在建置時判斷，一律用台灣時間。
 * 有填結束時間（time 寫成「15:00–17:00」）時，當天過了結束時間就算過往；沒填就算到當天結束。
 */
export function isUpcoming(date: Date, time?: string) {
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(date);
  const end = time?.match(/[–—\-－~～]\s*(\d{1,2}:\d{2})/)?.[1].padStart(5, '0') ?? '23:59';
  return Date.now() <= new Date(`${day}T${end}:00+08:00`).getTime();
}

export function byDateDesc<T extends { data: { date?: Date } }>(a: T, b: T) {
  return (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0);
}

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
