// Decorative layer for Christmas mode: falling snow, a drift along the bottom and a string of lights
// Positions come from the index so the flakes stay put across re-renders
const flakes = Array.from({ length: 60 }, (_, i) => {
  const duration = 9 + ((i * 7) % 11);
  return {
    left: `${(i * 37.7) % 100}%`,
    size: `${2 + ((i * 3) % 5)}px`,
    opacity: 0.35 + ((i * 13) % 6) / 10,
    duration: `${duration}s`,
    delay: `-${(i * 5.3) % duration}s`,
    sway: `${(i % 2 ? 1 : -1) * (2 + (i % 4))}vw`,
  };
});

const BULB_COLORS = ["#ef233c", "#f5c542", "#22c55e", "#38bdf8"];
const bulbs = Array.from({ length: 48 }, (_, i) => BULB_COLORS[i % BULB_COLORS.length]);

const HolidayAmbience = () => (
  <>
    <div className="fixed inset-0 z-[44] pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,25,15,0.5)_100%)]" />
      <div className="snowdrift" />
      {flakes.map((flake, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            "--snow-duration": flake.duration,
            "--snow-delay": flake.delay,
            "--snow-sway": flake.sway,
          }}
        />
      ))}
    </div>
    {/* Sits above the navbar, which would otherwise cover it */}
    <div className="light-string" aria-hidden="true">
      {bulbs.map((color, i) => (
        <span key={i} className="bulb" style={{ "--bulb": color, animationDelay: `-${(i % 4) * 0.6}s` }} />
      ))}
    </div>
  </>
);

export default HolidayAmbience;
