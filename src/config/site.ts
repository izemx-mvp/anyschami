export type DayKey = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = dimanche … 6 = samedi

export interface TimeRange {
  open: string; // "HH:MM"
  close: string; // "HH:MM"
}

export const DAY_LABELS: Record<DayKey, string> = {
  0: "Dimanche",
  1: "Lundi",
  2: "Mardi",
  3: "Mercredi",
  4: "Jeudi",
  5: "Vendredi",
  6: "Samedi",
};

// TO VERIFY with client
const OPENING_HOURS: Record<DayKey, TimeRange[]> = {
  0: [],
  1: [
    { open: "09:00", close: "13:00" },
    { open: "15:00", close: "19:00" },
  ],
  2: [
    { open: "09:00", close: "13:00" },
    { open: "15:00", close: "19:00" },
  ],
  3: [
    { open: "09:00", close: "13:00" },
    { open: "15:00", close: "19:00" },
  ],
  4: [
    { open: "09:00", close: "13:00" },
    { open: "15:00", close: "19:00" },
  ],
  5: [
    { open: "09:00", close: "13:00" },
    { open: "15:00", close: "19:00" },
  ],
  6: [{ open: "09:00", close: "13:00" }],
};

const WHATSAPP_NUMBER = "212777026052";
const DEFAULT_WHATSAPP_MESSAGE =
  "Bonjour, je souhaite prendre rendez-vous au Cabinet du Dr Anys Chami.";

export const site = {
  name: "Cabinet Dr Anys Chami",
  doctorName: "Dr Anys Chami",
  doctorTitle: "Médecin généraliste",
  degree: "Doctorat en médecine (MD)",
  education: "Faculté de Médecine et de Pharmacie de Casablanca",
  city: "Mohammedia",
  timeZone: "Africa/Casablanca",
  address: {
    street: "9-10 Bd Mohammed VI, Lot El Manar",
    unit: "Appartement 2, 1er étage",
    postalCode: "28800",
    city: "Mohammedia",
    country: "Maroc",
    oneLine: "9-10 Bd Mohammed VI, Lot El Manar, Appt 2, 1er étage, Mohammedia 28800",
  },
  mapQuery: "9-10 Boulevard Mohammed VI, Lot El Manar, Mohammedia 28800, Maroc",
  phones: [
    {
      label: "Téléphone & WhatsApp",
      display: "07 77 02 60 52",
      raw: "0777026052",
      tel: "+212777026052",
    },
    { label: "Téléphone", display: "06 53 54 89 88", raw: "0653548988", tel: "+212653548988" },
  ],
  whatsapp: {
    number: WHATSAPP_NUMBER,
    display: "07 77 02 60 52",
    defaultMessage: DEFAULT_WHATSAPP_MESSAGE,
  },
  hours: OPENING_HOURS,
} as const;

export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Google Maps — points to the practice's Google listing ("Cabinet du Docteur Chami Anys").
// Replace with the official Google Maps share / embed link if provided.
const MAP_PLACE = "Cabinet du Docteur Chami Anys, 9-10 Bd Mohammed VI, Mohammedia";
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(MAP_PLACE)}&z=17&output=embed`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_PLACE)}`;
export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_PLACE)}`;

/** "09:00" → "09h00" */
export function formatTime(t: string): string {
  return t.replace(":", "h");
}

/** Rows for an hours table, grouping identical consecutive weekdays (lundi → vendredi). */
export function hoursRows(): { label: string; days: DayKey[]; value: string }[] {
  const order: DayKey[] = [1, 2, 3, 4, 5, 6, 0];
  const rows: { label: string; days: DayKey[]; value: string }[] = [];
  for (const day of order) {
    const ranges = OPENING_HOURS[day];
    const value =
      ranges.length === 0
        ? "Fermé"
        : ranges.map((r) => `${formatTime(r.open)} – ${formatTime(r.close)}`).join("  ·  ");
    const last = rows.at(-1);
    if (last && last.value === value) {
      last.days.push(day);
    } else {
      rows.push({ label: "", days: [day], value });
    }
  }
  for (const row of rows) {
    const first = row.days[0] as DayKey;
    const lastDay = row.days.at(-1) as DayKey;
    row.label =
      row.days.length > 1 ? `${DAY_LABELS[first]} – ${DAY_LABELS[lastDay]}` : DAY_LABELS[first];
  }
  return rows;
}

function toMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

/** Current day + minutes-since-midnight in Africa/Casablanca, whatever the visitor's own zone. */
export function casablancaNow(date: Date = new Date()): { day: DayKey; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: site.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const day = Math.max(0, weekdays.indexOf(get("weekday"))) as DayKey;
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  return { day, minutes };
}

export interface OpenStatus {
  isOpen: boolean;
  /** Short label, e.g. "Ouvert maintenant" or "Fermé · ouvre à 15h00" */
  label: string;
  /** Extra detail, e.g. "Ferme à 13h00" */
  detail: string;
  today: DayKey;
}

export function getOpenStatus(date: Date = new Date()): OpenStatus {
  const { day, minutes } = casablancaNow(date);
  const today = OPENING_HOURS[day];

  const current = today.find((r) => minutes >= toMinutes(r.open) && minutes < toMinutes(r.close));
  if (current) {
    return {
      isOpen: true,
      label: "Ouvert maintenant",
      detail: `Ferme à ${formatTime(current.close)}`,
      today: day,
    };
  }

  const laterToday = today.find((r) => toMinutes(r.open) > minutes);
  if (laterToday) {
    const at = formatTime(laterToday.open);
    return {
      isOpen: false,
      label: `Fermé · ouvre à ${at}`,
      detail: `Réouverture à ${at}`,
      today: day,
    };
  }

  for (let offset = 1; offset <= 7; offset++) {
    const next = ((day + offset) % 7) as DayKey;
    const first = OPENING_HOURS[next][0];
    if (first) {
      const at = formatTime(first.open);
      const when = offset === 1 ? "demain" : DAY_LABELS[next].toLowerCase();
      return {
        isOpen: false,
        label: `Fermé · ouvre ${when} à ${at}`,
        detail: `Réouverture ${when} à ${at}`,
        today: day,
      };
    }
  }

  return { isOpen: false, label: "Fermé", detail: "", today: day };
}

export const navItems = [
  { to: "/", label: "Accueil" },
  { to: "/le-docteur", label: "Le Docteur" },
  { to: "/soins", label: "Soins" },
  { to: "/conseils-sante", label: "Conseils santé" },
  { to: "/infos-pratiques", label: "Infos pratiques" },
  { to: "/contact", label: "Contact" },
] as const;
