// Talks to the Django API. Every page that shows events goes through here.

export type ProgrammeItem = { time: string; activity: string; note: string };

export type EventSummary = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  start_time: string; // HH:MM
  end_time: string | null;
  venue: string;
  address: string;
  price_regular: string;
  price_early_bird: string | null;
  early_bird_ends: string | null;
  early_bird_active: boolean;
  current_price: string;
  deposit: string;
  includes: string[];
  dress_code: string;
  dress_colours: string[];
  cover_image: string | null;
  status: "published" | "closed";
  is_bookable: boolean;
};

export type EventDetail = EventSummary & {
  description: string;
  capacity: number;
  balance_due_date: string;
  programme: ProgrammeItem[];
};

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

async function get<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate: 60 } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`API ${res.status}`);
    return (await res.json()) as T;
  } catch (err) {
    console.error(`Could not load ${path}:`, err);
    throw err;
  }
}

/** Upcoming events, soonest first. Returns null if the API can't be reached. */
export async function getUpcomingEvents(): Promise<EventSummary[] | null> {
  try {
    return (await get<EventSummary[]>("/api/events/")) ?? [];
  } catch {
    return null;
  }
}

/** Past events, newest first. Returns null if the API can't be reached. */
export async function getPastEvents(): Promise<EventSummary[] | null> {
  try {
    return (await get<EventSummary[]>("/api/events/?when=past")) ?? [];
  } catch {
    return null;
  }
}

/** One event with its programme. Null means not found. */
export async function getEvent(slug: string): Promise<EventDetail | null> {
  return get<EventDetail>(`/api/events/${encodeURIComponent(slug)}/`);
}
