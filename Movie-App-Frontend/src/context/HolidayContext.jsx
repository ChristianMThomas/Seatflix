import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Possession from "../components/Possession";
import HolidayAmbience from "../components/HolidayAmbience";

// Background track in public/audio/
const MUSIC_SRC = "/audio/christmas.mp3";

const STORAGE_KEY = "seatflix-holiday";
const MUSIC_VOLUME = 0.35;
// Christmas mode won't stay off: after this long without it the site takes the mouse and turns it
// back on, and switching it off yourself provokes it almost immediately
const POSSESS_IDLE_MS = 150 * 1000;
const POSSESS_REVOLT_MS = 2500;

const HolidayContext = createContext(null);

// Last known pointer position, so the possessed cursor starts where the real one was
let lastPointer = null;

const loadSettings = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { festive: !!saved?.festive, music: !!saved?.music };
  } catch {
    return { festive: false, music: false };
  }
};

export const HolidayProvider = ({ children }) => {
  const [settings, setSettings] = useState(loadSettings);
  const [musicMissing, setMusicMissing] = useState(false);
  const [possessed, setPossessed] = useState(null);
  const musicRef = useRef(null);
  const turnedOffRef = useRef(false);

  // Nothing festive while a movie or show is playing; settings are kept for when the user leaves
  const suppressed = useLocation().pathname.toLowerCase().startsWith("/watch");
  const festive = settings.festive && !suppressed;
  const music = settings.music && !suppressed;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage unavailable (private mode); settings just won't persist
    }
  }, [settings]);

  useEffect(() => {
    const root = document.documentElement;
    if (festive) root.dataset.theme = "christmas";
    else delete root.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", festive ? "#04100b" : "#07070b");
  }, [festive]);

  // Background music. Browsers block audio until the user interacts with the page, so after a
  // reload with music on we wait for the first click or key press before starting it.
  useEffect(() => {
    if (!music) {
      musicRef.current?.pause();
      return;
    }

    if (!musicRef.current) {
      const audio = new Audio(MUSIC_SRC);
      audio.loop = true;
      audio.volume = MUSIC_VOLUME;
      audio.addEventListener("error", () => {
        console.warn(`Christmas music not found. Add an audio file at public${MUSIC_SRC}`);
        setMusicMissing(true);
      });
      musicRef.current = audio;
    }

    const audio = musicRef.current;
    const start = () => audio.play().catch(() => {});
    const events = ["pointerdown", "keydown"];
    audio.play().catch(() => events.forEach((e) => window.addEventListener(e, start, { once: true })));

    return () => {
      events.forEach((e) => window.removeEventListener(e, start));
      audio.pause();
    };
  }, [music]);

  useEffect(() => {
    const track = (e) => {
      lastPointer = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("pointermove", track, { passive: true });
    return () => window.removeEventListener("pointermove", track);
  }, []);

  // Possession timer: runs whenever any part of Christmas mode is off outside the watch page
  const fullyOn = festive && music;
  useEffect(() => {
    if (suppressed || fullyOn || possessed) return;
    const delay = turnedOffRef.current ? POSSESS_REVOLT_MS : POSSESS_IDLE_MS;
    turnedOffRef.current = false;
    const timer = setTimeout(() => setPossessed({ from: lastPointer }), delay);
    return () => clearTimeout(timer);
  }, [suppressed, fullyOn, possessed]);

  // Turning Christmas mode off also silences the music. Switching either one
  // off flags it so the possession comes for the user right away.
  const toggleHoliday = useCallback(() => {
    if (festive) turnedOffRef.current = true;
    setSettings((s) => (s.festive ? { festive: false, music: false } : { ...s, festive: true }));
  }, [festive]);
  const toggleMusic = useCallback(() => {
    if (music) turnedOffRef.current = true;
    setSettings((s) => ({ ...s, music: !s.music }));
  }, [music]);
  const endPossession = useCallback(() => setPossessed(null), []);
  return (
    <HolidayContext.Provider
      value={{ festive, music, musicMissing, suppressed, toggleHoliday, toggleMusic }}
    >
      {children}
      {festive && <HolidayAmbience />}
      {possessed && !suppressed && <Possession from={possessed.from} onDone={endPossession} />}
    </HolidayContext.Provider>
  );
};

export const useHoliday = () => useContext(HolidayContext);
