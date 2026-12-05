import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MoviecardSkeleton } from "./Moviecard";
import { img } from "../tmdb";
import { resumePath, timeAgo } from "../history";

const TABS = [
  { key: "movie", label: "Movies" },
  { key: "tv", label: "Shows" },
];

const PlayIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const RemoveButton = ({ title, onClick, className = "" }) => (
  <button
    type="button"
    onClick={onClick}
    className={`btn-icon w-8 h-8 bg-black/60 hover:bg-ember/80 hover:border-ember ${className}`}
    aria-label={`Remove ${title} from history`}
    title="Remove from history"
  >
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
      <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  </button>
);

const episodeLabel = (entry) => (entry.season ? `S${entry.season} · E${entry.episode || 1}` : null);

// The most recently watched title, shown as a wide cinematic "pick up where you left off" card
const Featured = ({ entry, onRemove }) => {
  const isTv = entry.mediaType === "tv";
  const episode = episodeLabel(entry);
  const backdrop = img(entry.backdropPath, "w1280") || img(entry.posterPath, "w780");

  return (
    <article
      className="group relative overflow-hidden rounded-3xl ring-1 ring-white/10 shadow-[0_40px_120px_-30px_rgba(0,0,0,1)] animate-fade-in"
    >
      <div className="absolute inset-0">
        {backdrop ? (
          <img src={backdrop} alt="" className="w-full h-full object-cover animate-ken-burns" />
        ) : (
          <div className="w-full h-full bg-surface-2" />
        )}
      </div>
      <div className="absolute inset-0 scrim-left" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
      {/* Projector light sweeping across the frame */}
      <div className="pointer-events-none absolute -inset-y-10 -left-1/3 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-transform duration-[1400ms] ease-out group-hover:translate-x-[420%]" />

      <RemoveButton title={entry.title} onClick={() => onRemove(entry)} className="absolute top-4 right-4 z-10" />

      <div className="relative flex items-end gap-6 sm:gap-8 p-6 sm:p-10 min-h-[300px] sm:min-h-[380px]">
        {entry.posterPath && (
          <img
            src={img(entry.posterPath, "w342")}
            alt=""
            className="hidden sm:block w-36 lg:w-44 shrink-0 rounded-xl ring-1 ring-white/15 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] animate-float"
          />
        )}

        <div className="min-w-0 animate-slide-in-up">
          <p className="eyebrow mb-3">
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-brand animate-ping opacity-60" />
              <span className="relative w-2 h-2 rounded-full bg-brand" />
            </span>
            Last watched · {timeAgo(entry.watchedAt)}
          </p>
          <h3 className="font-display text-4xl sm:text-6xl text-white leading-[0.95] text-glow line-clamp-2">
            {entry.title}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="chip">{isTv ? "Series" : "Feature Film"}</span>
            {episode && (
              <span className="chip text-brand border-brand/30">
                Left off at Season {entry.season}, Episode {entry.episode || 1}
              </span>
            )}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={resumePath(entry)} className="btn-primary px-7">
              <PlayIcon />
              {episode ? `Resume ${episode}` : "Watch again"}
            </Link>
            <Link to={`/Watch/${entry.mediaType}/${entry.tmdbId}`} className="btn-secondary px-7">
              Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

const HistoryCard = ({ entry, index, onRemove }) => {
  const navigate = useNavigate();
  const episode = episodeLabel(entry);

  return (
    <li className="list-none animate-slide-in-up" style={{ animationDelay: `${Math.min(index, 12) * 50}ms` }}>
      <div className="movie-card group relative">
        <button
          type="button"
          onClick={() => navigate(resumePath(entry))}
          className="block w-full text-left cursor-pointer outline-none"
          aria-label={`${episode ? "Resume" : "Watch"} ${entry.title}`}
        >
          <div className="poster-frame">
            <img
              src={img(entry.posterPath, "w342") || "/No-Poster.png"}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {episode && (
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-extrabold tracking-wider text-brand border border-brand/30">
                {episode}
              </span>
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-brand text-white shadow-[0_0_40px_rgb(var(--brand-rgb)/0.7)] scale-75 group-hover:scale-100 transition-transform duration-300">
                <PlayIcon className="w-5 h-5 ml-0.5" />
              </span>
            </div>
          </div>
          <div className="mt-3 px-0.5">
            <h4 className="text-sm font-bold text-white leading-snug line-clamp-1 group-hover:text-brand transition-colors">
              {entry.title}
            </h4>
            <p className="mt-0.5 text-xs text-gray-100 font-medium">{timeAgo(entry.watchedAt)}</p>
          </div>
        </button>
        <RemoveButton
          title={entry.title}
          onClick={() => onRemove(entry)}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
        />
      </div>
    </li>
  );
};

const EmptyState = ({ tab }) => (
  <div className="panel relative overflow-hidden px-6 py-16 text-center animate-fade-in">
    <div className="absolute left-1/2 top-0 -translate-x-1/2 w-72 h-40 bg-brand/15 blur-3xl rounded-full" />
    <svg className="relative w-14 h-14 mx-auto text-brand/80" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 9h19M7 5v4m5-4v4m5-4v4" strokeLinecap="round" />
    </svg>
    <h3 className="relative mt-5 font-display text-3xl text-white">
      No {tab === "tv" ? "shows" : "movies"} yet
    </h3>
    <p className="relative mt-2 text-light-200 max-w-sm mx-auto">
      Press play on anything and it'll land here, ready to pick up right where you left off.
    </p>
    <Link to="/Search" className="relative btn-primary mt-7">
      Find something to watch
    </Link>
  </div>
);

const WatchHistory = ({ history, loading, error, onRemove }) => {
  const [tab, setTab] = useState("movie");
  const items = history.filter((entry) => entry.mediaType === tab);
  const counts = {
    movie: history.filter((entry) => entry.mediaType === "movie").length,
    tv: history.filter((entry) => entry.mediaType === "tv").length,
  };
  const [latest, ...rest] = items;

  return (
    <section className="mb-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <p className="eyebrow mb-2">
            <span className="w-6 h-px bg-brand" />
            Your collection
          </p>
          <h2 className="row-title">Watch History</h2>
        </div>

        <div className="relative grid grid-cols-2 p-1 rounded-full glass self-start sm:self-auto" role="tablist" aria-label="Watch history type">
          {/* Sliding highlight behind the active tab */}
          <span
            className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-brand to-brand-glow shadow-[0_8px_30px_-6px_rgb(var(--brand-rgb)/0.6)] transition-transform duration-300 ease-out"
            style={{ transform: tab === "tv" ? "translateX(100%)" : "translateX(0)" }}
          />
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`relative z-10 px-5 py-2 rounded-full text-sm font-bold transition-colors cursor-pointer ${
                tab === key ? "text-white" : "text-light-200 hover:text-white"
              }`}
            >
              {label}
              <span className={`ml-2 text-xs ${tab === key ? "text-white/80" : "text-gray-100"}`}>{counts[key]}</span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-8">
          <div className="skeleton h-[300px] sm:h-[380px] rounded-3xl" />
          <ul className="poster-grid">
            {Array.from({ length: 5 }, (_, i) => <MoviecardSkeleton key={i} />)}
          </ul>
        </div>
      ) : error ? (
        <div className="alert-error" role="alert">
          <p className="text-white text-sm">{error}</p>
        </div>
      ) : !latest ? (
        <EmptyState tab={tab} />
      ) : (
        <div key={tab} className="space-y-8">
          <Featured key={`${latest.mediaType}-${latest.tmdbId}`} entry={latest} onRemove={onRemove} />
          {rest.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-light-200 mb-4">
                Earlier · {rest.length} {tab === "tv" ? (rest.length === 1 ? "show" : "shows") : rest.length === 1 ? "movie" : "movies"}
              </p>
              <ul className="poster-grid">
                {rest.map((entry, i) => (
                  <HistoryCard key={`${entry.mediaType}-${entry.tmdbId}`} entry={entry} index={i} onRemove={onRemove} />
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default WatchHistory;
