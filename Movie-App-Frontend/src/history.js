import api, { endpoints } from "./api";

// The local dev login uses a fake token the backend would reject (and a 401 signs the user out),
// so dev sessions keep their history in localStorage instead
export const isDevSession = () => localStorage.getItem("authToken") === "dev-token";

const DEV_KEY = "devWatchHistory";
const readDev = () => JSON.parse(localStorage.getItem(DEV_KEY) || "[]");
const writeDev = (items) => localStorage.setItem(DEV_KEY, JSON.stringify(items));
const sameTitle = (a, mediaType, tmdbId) => a.mediaType === mediaType && a.tmdbId === tmdbId;

export const fetchHistory = async () => {
  if (isDevSession()) return readDev();
  const res = await api.get(endpoints.history);
  return res.data;
};

// Record that the user started watching a title (re-watching moves it to the top)
export const recordWatch = (entry) => {
  if (isDevSession()) {
    const rest = readDev().filter((item) => !sameTitle(item, entry.mediaType, entry.tmdbId));
    writeDev([{ ...entry, watchedAt: new Date().toISOString() }, ...rest]);
    return;
  }
  api.post(endpoints.history, entry).catch((err) => console.error("Failed to record watch:", err));
};

export const removeFromHistory = async (mediaType, tmdbId) => {
  if (isDevSession()) {
    writeDev(readDev().filter((item) => !sameTitle(item, mediaType, tmdbId)));
    return;
  }
  await api.delete(`${endpoints.history}/${mediaType}/${tmdbId}`);
};

// Watch page link that resumes where the user left off
export const resumePath = (entry) =>
  entry.mediaType === "tv" && entry.season
    ? `/Watch/tv/${entry.tmdbId}?play=1&s=${entry.season}&e=${entry.episode || 1}`
    : `/Watch/${entry.mediaType}/${entry.tmdbId}?play=1`;

const UNITS = [
  ["year", 31536000],
  ["month", 2592000],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];
const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

export const timeAgo = (iso) => {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000;
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return relative.format(Math.round(seconds / size), unit);
  }
  return "just now";
};
