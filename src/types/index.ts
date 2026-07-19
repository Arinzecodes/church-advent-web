export interface Clergy {
  id: number;
  name: string;
  role: string;
  phone: string;
  imageUrl: string;
}

export interface Activity {
  day: string;
  events: { time: string; name: string }[];
}

export interface Notice {
  id: number;
  title: string;
  details: string;
}

export interface ChurchNeed {
  id: number;
  item: string;
}

export interface Business {
  id: number;
  name: string;
  imageUrl: string;
}

export interface CalendarEvent {
  date: string;
  event: string;
}