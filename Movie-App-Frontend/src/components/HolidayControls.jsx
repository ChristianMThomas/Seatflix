import { useHoliday } from "../context/HolidayContext";

const ORNAMENTS = [
  { cx: 13.5, cy: 12, fill: "#ef233c" },
  { cx: 18.5, cy: 16.5, fill: "#38bdf8" },
  { cx: 12, cy: 20, fill: "#f5c542" },
  { cx: 21, cy: 23.5, fill: "#ef233c" },
  { cx: 15, cy: 24, fill: "#fff" },
];

const Tree = ({ lit }) => (
  <svg viewBox="0 0 32 32" className={`w-6 h-6 transition-all duration-500 ${lit ? "drop-shadow-[0_0_8px_rgba(245,197,66,0.8)]" : "grayscale opacity-70"}`} aria-hidden="true">
    <rect x="14" y="26" width="4" height="5" rx="0.8" fill="#92400e" />
    <path d="M16 5l6 8h-3l6 7h-3.5l6 7h-23l6-7H7l6-7h-3Z" fill="#16a34a" />
    <path d="M16 1l1.2 2.7 2.9.3-2.2 1.9.7 2.9L16 7.3l-2.6 1.5.7-2.9L11.9 4l2.9-.3Z" fill="#fde047" />
    {ORNAMENTS.map((ornament, i) => (
      <circle key={i} {...ornament} r="1.5" className={lit ? "animate-twinkle" : ""} style={{ animationDelay: `-${i * 0.5}s` }} />
    ))}
  </svg>
);

const Slash = () => <path strokeLinecap="round" d="M4 4l16 16" />;

const HolidayControls = () => {
  const { festive, music, musicMissing, suppressed, toggleHoliday, toggleMusic } = useHoliday();
  if (suppressed) return null;

  const toggleClass = (on) =>
    `btn-icon w-10 h-10 animate-fade-in ${on ? "text-brand border-brand/50 bg-brand/15 hover:bg-brand/25" : "text-light-200"}`;

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {festive && (
        <>
          <button
            data-holiday-toggle="music"
            onClick={toggleMusic}
            aria-pressed={music}
            aria-label="Christmas music"
            title={musicMissing ? "No music file found yet" : music ? "Music on" : "Music off"}
            className={toggleClass(music)}
          >
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 18V5l11-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="17" cy="16" r="3" />
              {!music && <Slash />}
            </svg>
          </button>
        </>
      )}

      <button
        data-holiday-toggle="theme"
        onClick={toggleHoliday}
        aria-pressed={festive}
        aria-label="Christmas theme"
        title={festive ? "Turn off Christmas mode" : "Turn on Christmas mode"}
        className={`btn-icon w-10 h-10 ${festive ? "border-brand/60 bg-brand/15 shadow-[0_0_24px_-4px_rgb(var(--brand-rgb)/0.8)]" : ""}`}
      >
        <Tree lit={festive} />
      </button>
    </div>
  );
};

export default HolidayControls;
