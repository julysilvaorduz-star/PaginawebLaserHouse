/**
 * Horarios de atención de cada sede, para avisar en el formulario de "Agenda
 * tu valoración" qué días y en qué horario se puede pedir cita.
 *
 * Para cambiar un horario se edita solo este archivo. Los días van de 0 a 6:
 * 0 = domingo, 1 = lunes … 6 = sábado. Las horas van en formato de 24 horas.
 */

/** Horario de un día: de qué hora a qué hora (por ejemplo [8, 17] = 8:00 a 17:00). */
export type Hours = [open: number, close: number];

/** Resultado para un día concreto en una sede. */
export interface DayCheck {
  /** Si se atiende ese día (para ese servicio). */
  open: boolean;
  /** Por qué no se atiende, en una frase para la persona. */
  reason?: string;
  /** Horario de ese día, si se conoce. */
  hours?: Hours;
}

const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

/** Tunja: los domingos se alternan, empezando el 10 de enero de 2027 con día completo. */
const TUNJA_FIRST_FULL_SUNDAY = '2027-01-10';
/** Domingos en que Tunja no abre. */
const TUNJA_CLOSED_DATES = ['2027-01-03'];

/**
 * Días en que no abre ninguna sede (además de los festivos, que se calculan
 * solos). Formato "AAAA-MM-DD".
 */
const CLOSED_ALL = ['2026-12-31', '2027-01-02'];

/** Servicio de Bogotá con horario propio. */
const TATTOO = 'Eliminación de tatuajes';

/** Texto corto con los días y horarios de la sede, para mostrar antes de elegir el día. */
export function scheduleSummary(city: string | null, service: string): string {
  switch (city) {
    case 'Bogotá':
      return service === TATTOO
        ? 'En Bogotá la eliminación de tatuajes es los viernes de 1:00 a 6:00 p. m. y los sábados de 8:00 a. m. a 6:00 p. m.'
        : 'En Bogotá atendemos de lunes a sábado, de 8:00 a. m. a 8:00 p. m.';
    case 'Cajicá':
      return 'En Cajicá atendemos de lunes a viernes, de 8:00 a. m. a 5:00 p. m.';
    case 'Pereira':
      return 'En Pereira atendemos de 8:00 a. m. a 5:00 p. m., excepto los miércoles y los domingos.';
    case 'Tunja':
      return 'En Tunja atendemos solo los domingos.';
    default:
      return '';
  }
}

/** Revisa si en esa sede se atiende ese día ("2027-01-10") para ese servicio. */
export function checkDay(city: string | null, iso: string, service: string): DayCheck {
  const date = new Date(`${iso}T12:00:00`);
  const weekday = date.getDay();
  const dayName = DAY_NAMES[weekday];

  if (CLOSED_ALL.includes(iso)) {
    return { open: false, reason: `El ${formatShort(date)} no atendemos en ninguna sede.` };
  }
  if (isHoliday(iso)) {
    return { open: false, reason: `El ${dayName} ${formatShort(date)} es festivo y no atendemos.` };
  }

  switch (city) {
    case 'Bogotá': {
      if (weekday === 0) {
        return { open: false, reason: 'En Bogotá no atendemos los domingos.' };
      }
      if (service === TATTOO) {
        if (weekday === 5) return { open: true, hours: [13, 18] };
        if (weekday === 6) return { open: true, hours: [8, 18] };
        return {
          open: false,
          reason: `En Bogotá la eliminación de tatuajes es solo los viernes y sábados, no el ${dayName}.`,
        };
      }
      return { open: true, hours: [8, 20] };
    }

    case 'Cajicá':
      if (weekday === 6 || weekday === 0) {
        return { open: false, reason: `En Cajicá no atendemos los ${weekday === 6 ? 'sábados' : 'domingos'}.` };
      }
      return { open: true, hours: [8, 17] };

    case 'Pereira':
      if (weekday === 3 || weekday === 0) {
        return { open: false, reason: `En Pereira no atendemos los ${weekday === 3 ? 'miércoles' : 'domingos'}.` };
      }
      return { open: true, hours: [8, 17] };

    case 'Tunja': {
      if (weekday !== 0) {
        return { open: false, reason: 'En Tunja atendemos solo los domingos.' };
      }
      if (TUNJA_CLOSED_DATES.includes(iso)) {
        return { open: false, reason: `El domingo ${formatShort(date)} la sede de Tunja no abre.` };
      }
      // Domingos alternos: uno de 8:00 a 5:00 p. m. y el siguiente de 8:00 a 12:00 m.
      const weeks = Math.round((date.getTime() - new Date(`${TUNJA_FIRST_FULL_SUNDAY}T12:00:00`).getTime()) / (7 * 864e5));
      return { open: true, hours: weeks % 2 === 0 ? [8, 17] : [8, 12] };
    }

    default:
      return { open: true };
  }
}

/** [8, 17] → "8:00 a. m. a 5:00 p. m." */
export function formatHours([open, close]: Hours): string {
  return `${formatHour(open)} a ${formatHour(close)}`;
}

function formatHour(hour: number): string {
  if (hour === 12) return '12:00 m.';
  return hour < 12 ? `${hour}:00 a. m.` : `${hour - 12}:00 p. m.`;
}

function formatShort(date: Date): string {
  return date.toLocaleDateString('es-CO', { day: 'numeric', month: 'long' });
}

/* ---------- Festivos de Colombia ---------- */

/** Si la fecha ("2027-01-11") es festivo en Colombia. */
export function isHoliday(iso: string): boolean {
  return colombianHolidays(Number(iso.slice(0, 4))).includes(iso);
}

const holidayCache = new Map<number, string[]>();

/**
 * Festivos de Colombia de un año, calculados (no hay que actualizarlos cada
 * año): los fijos, los que se pasan al lunes siguiente (Ley Emiliani) y los
 * que dependen de la Semana Santa.
 */
export function colombianHolidays(year: number): string[] {
  const cached = holidayCache.get(year);
  if (cached) return cached;

  const day = (m: number, d: number) => new Date(year, m - 1, d, 12);
  const toMonday = (date: Date) => {
    const shift = (8 - date.getDay()) % 7; // lunes = 1
    return addDays(date, shift);
  };
  const easter = easterSunday(year);

  const dates = [
    // Fijos
    day(1, 1), day(5, 1), day(7, 20), day(8, 7), day(12, 8), day(12, 25),
    // Se pasan al lunes siguiente
    toMonday(day(1, 6)), toMonday(day(3, 19)), toMonday(day(6, 29)), toMonday(day(8, 15)),
    toMonday(day(10, 12)), toMonday(day(11, 1)), toMonday(day(11, 11)),
    // Semana Santa y los que dependen de ella
    addDays(easter, -3), addDays(easter, -2),
    toMonday(addDays(easter, 39)), toMonday(addDays(easter, 60)), toMonday(addDays(easter, 68)),
  ];
  const list = dates.map(toIso);
  holidayCache.set(year, list);
  return list;
}

/** Domingo de Pascua (algoritmo de Meeus/Jones/Butcher). */
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const dayOfMonth = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, dayOfMonth, 12);
}

function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function toIso(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
