export type Mix = {
  id: string;
  title: string;
  /** Genre shown as the chapter's giant backdrop word. */
  genre: string;
  tags: readonly string[];
  /** Length in seconds, shown before the file has loaded. */
  length: number;
  src: string;
  cover: string;
  mixcloud: string;
};

export const MIX_ARTIST = "DIA";

export const mixes: readonly Mix[] = [
  {
    id: "make-it-dia",
    title: "Make It Dia",
    genre: "House",
    tags: ["Alternative", "House", "Chicago house", "Multi-genre", "Open Format"],
    length: 2045,
    src: "/mixes/make-it-dia.m4a",
    cover: "/mixes/make-it-dia.jpg",
    mixcloud: "https://www.mixcloud.com/djdiaray/make-it-dia/",
  },
  {
    id: "dia-in-kitchen",
    title: "Dia in kitchen",
    genre: "R&B",
    tags: ["Open Format", "Multi-genre", "R&B"],
    length: 2248,
    src: "/mixes/dia-in-kitchen.m4a",
    cover: "/mixes/dia-in-kitchen.jpg",
    mixcloud: "https://www.mixcloud.com/djdiaray/dia-in-kitchen/",
  },
  {
    id: "miss-dia",
    title: "Miss dia",
    genre: "Hip Hop",
    tags: ["Multi-genre", "Open Format", "R&B", "Hip Hop", "Pop"],
    length: 1231,
    src: "/mixes/miss-dia.m4a",
    cover: "/mixes/miss-dia.jpg",
    mixcloud: "https://www.mixcloud.com/djdiaray/miss-dia/",
  },
];

/** "34:05" style length. */
export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rest = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${rest}` : `${m}:${rest}`;
}
