
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate } from 'react-router';
import { Play, Pause, RotateCcw, ArrowLeft, Share2, Volume2, VolumeX } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useJaapOn } from '../useJaap';
import { useLang } from '../i18n';

const TOTAL = 108;
const AUDIO = `${import.meta.env.BASE_URL}sitaram.mp3`;
const STATS_KEY = 'sitaram_jaap_stats_v1';

// Song's "सीताराम" sections in seconds: [startSec, endSec, countInSection]
// Adjust these timestamps to match the exact start/end of each "सीताराम" block in your mp3
const SECTIONS: Array<[number, number, number]> = [
  [0, 14, 16],    // 0:00–0:14  ("सीताराम" x 16)
  [26, 40, 16],   // 0:26–0:40  ("सीताराम" x 16)
  [52, 66, 16],   // 0:52–1:06  ("सीताराम" x 16)
  [78, 92, 16],   // 1:18–1:32  ("सीताराम" x 16)
  [104, 118, 16], // 1:44–1:58  ("सीताराम" x 16)
  [130, 144, 16], // 2:10–2:24  ("सीताराम" x 16)
  [156, 166, 12], // 2:36–2:46  (remaining 12 to reach 108)
];

type JaapStats = {
  date: string;
  todayMala: number;
  totalMala: number;
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadStats(): JaapStats {
  const today = todayKey();
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as JaapStats;
      return {
        date: today,
        todayMala: parsed.date === today ? parsed.todayMala || 0 : 0,
        totalMala: parsed.totalMala || 0,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { date: today, todayMala: 0, totalMala: 0 };
}

function saveStats(stats: JaapStats) {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // ignore storage errors
  }
}

function getCountForTime(sec: number): number {
  let done = 0;
  for (const [start, end, n] of SECTIONS) {
    if (sec < start) return done;
    if (sec <= end) {
      const progress = (sec - start) / (end - start);
      return Math.min(TOTAL, done + Math.floor(progress * n));
    }
    done += n;
  }
  return Math.min(TOTAL, done);
}

export function JaapButton() {
  const on = useJaapOn();
  const { t } = useLang();
  if (!on) return null;
  return (
    <div className="container mx-auto px-4 my-6">
      <Link to="/jaap" className="block text-center bg-[#3b0d0c] text-amber-200 font-bold text-lg py-4 rounded-2xl shadow-lg">
        📿 {t('108 सीताराम नाम जाप', '108 Sitaram Naam Jaap')}
      </Link>
    </div>
  );
}

export function Jaap() {
  const on = useJaapOn();
  const { t } = useLang();
  const still = useReducedMotion();
  const [count, setCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [noAudio, setNoAudio] = useState(false);
  const [stats, setStats] = useState<JaapStats>(() => loadStats());
  const audio = useRef<HTMLAudioElement | null>(null);
  const wakeLock = useRef<{ release: () => Promise<void> } | null>(null);
  const countedThisRound = useRef(false);
  const prevCount = useRef(0);
  const done = count >= TOTAL;

  // Pause audio & release wake lock on unmount
  useEffect(() => {
    return () => {
      audio.current?.pause();
      wakeLock.current?.release().catch(() => {});
    };
  }, []);

  // Stop if admin hides the page while it is playing
  useEffect(() => {
    if (on === false) {
      audio.current?.pause();
      wakeLock.current?.release().catch(() => {});
    }
  }, [on]);

  // Keep phone screen awake while playing
  useEffect(() => {
    const wl = (navigator as Navigator & { wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> } }).wakeLock;
    if (playing && wl) {
      wl.request('screen')
        .then((lock) => {
          wakeLock.current = lock;
        })
        .catch(() => {});
    } else if (!playing && wakeLock.current) {
      wakeLock.current.release().catch(() => {});
      wakeLock.current = null;
    }
  }, [playing]);

  // Gentle mobile vibration & mala completion tracking
  useEffect(() => {
    if (count > prevCount.current && count > 0) {
      navigator.vibrate?.(20);
    }
    prevCount.current = count;

    if (count >= TOTAL && !countedThisRound.current) {
      countedThisRound.current = true;
      setStats((prev) => {
        const today = todayKey();
        const next: JaapStats = {
          date: today,
          todayMala: (prev.date === today ? prev.todayMala : 0) + 1,
          totalMala: prev.totalMala + 1,
        };
        saveStats(next);
        return next;
      });
    }
  }, [count]);

  if (on === null) return <div className="min-h-screen bg-[#1a0d08]" />;
  if (!on) return <Navigate to="/" replace />;

  const play = () => {
    const a = audio.current;
    if (!a) return;
    a.play()
      .then(() => setPlaying(true))
      .catch((e) => {
        if (e.name !== 'AbortError') setNoAudio(true);
      });
  };

  const pause = () => {
    audio.current?.pause();
    setPlaying(false);
  };

  const restart = () => {
    pause();
    if (audio.current) audio.current.currentTime = 0;
    countedThisRound.current = false;
    prevCount.current = 0;
    setCount(0);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (audio.current) audio.current.muted = next;
  };

  const handleTimeUpdate = () => {
    const a = audio.current;
    if (!a) return;
    const next = getCountForTime(a.currentTime);
    setCount(next);
    if (next >= TOTAL) {
      a.pause();
      setPlaying(false);
    }
  };

  const shareText = encodeURIComponent(
    t(
      `🙏 मैंने अभी 108 श्री सीताराम नाम जाप पूर्ण किया! (कुल माला: ${stats.totalMala})\nआप भी जुड़ें: ${window.location.href}`,
      `🙏 I just completed 108 Shri Sitaram Naam Jaap! (Total Mala: ${stats.totalMala})\nJoin here: ${window.location.href}`
    )
  );

  return (
    <section className="py-6 px-4 min-h-screen text-center bg-[#1a0d08] text-amber-100">
      {/* Top bar with Back & Mute */}
      <div className="max-w-md mx-auto flex items-center justify-between mb-2">
        <Link
          to="/"
          aria-label={t('वापस जाएं', 'Back')}
          className="inline-flex items-center gap-1.5 text-amber-300/90 hover:text-amber-200 text-sm px-3 py-1.5 rounded-full border border-amber-500/30"
        >
          <ArrowLeft size={16} />
          {t('वापस', 'Back')}
        </Link>

        {!noAudio && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? t('आवाज़ चालू करें', 'Unmute') : t('मौन करें', 'Mute')}
            className="inline-flex items-center gap-1.5 text-amber-300/90 hover:text-amber-200 text-sm px-3 py-1.5 rounded-full border border-amber-500/30"
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            {muted ? t('मौन', 'Muted') : t('आवाज़', 'Sound')}
          </button>
        )}
      </div>

      <h2 className="text-4xl font-bold text-amber-300 mb-2">श्री सीताराम</h2>

      {/* Saved Mala Stats */}
      <div className="max-w-xs mx-auto flex justify-center gap-6 text-xs text-amber-200/80 mb-2">
        <span>
          {t('आज की माला', "Today's Mala")}: <strong className="text-amber-300">{stats.todayMala}</strong>
        </span>
        <span>
          {t('कुल माला', 'Total Mala')}: <strong className="text-amber-300">{stats.totalMala}</strong>
        </span>
      </div>

      <audio
        ref={audio}
        src={AUDIO}
        preload="auto"
        loop
        onTimeUpdate={handleTimeUpdate}
        onError={() => setNoAudio(true)}
      />

      <svg viewBox="0 0 400 400" className="w-full max-w-md mx-auto" aria-hidden="true">
        {Array.from({ length: TOTAL }, (_, i) => {
          const current = i === count && (playing || count > 0);
          return (
            <text
              key={i}
              x="352"
              y="200"
              transform={`rotate(${(i * 360) / TOTAL - 90} 200 200)`}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={current ? 11 : 8.5}
              fontWeight={current ? 700 : 400}
              fill={current ? '#ffffff' : i < count ? '#fbbf24' : '#7c6250'}
            >
              सीताराम
            </text>
          );
        })}
        <circle cx="200" cy="200" r="118" fill="none" stroke="#7c4a1e" />

        {/* Stylized Hanuman Ji standing on a lotus */}
        <motion.g
          key={count}
          initial={still ? false : { scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
          style={{ transformOrigin: '200px 200px' }}
        >
          {/* Tail */}
          <path
            d="M188 232 C142 232, 134 156, 166 122 C174 114, 184 118, 178 128 C173 136, 164 134, 166 127"
            fill="none"
            stroke="#c84b18"
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Soft golden halo behind head */}
          <circle cx="200" cy="144" r="30" fill="#fbbf24" opacity="0.14" />

          {/* Legs */}
          <rect x="186" y="256" width="11" height="24" rx="5" fill="#e56b2e" />
          <rect x="203" y="256" width="11" height="24" rx="5" fill="#e56b2e" />
          {/* Feet */}
          <ellipse cx="190" cy="280" rx="8" ry="4" fill="#f38d4c" />
          <ellipse cx="210" cy="280" rx="8" ry="4" fill="#f38d4c" />

          {/* Lotus pedestal */}
          <ellipse cx="200" cy="287" rx="36" ry="9" fill="#9d174d" opacity="0.6" />
          <path d="M168 286 Q178 274 188 285 Z" fill="#ec4899" />
          <path d="M232 286 Q222 274 212 285 Z" fill="#ec4899" />
          <path d="M180 288 Q190 272 200 286 Z" fill="#f472b6" />
          <path d="M220 288 Q210 272 200 286 Z" fill="#f472b6" />
          <path d="M192 289 Q200 274 208 289 Z" fill="#fbcfe8" />

          {/* Dhoti (crimson/maroon with gold border) */}
          <path d="M180 212 L220 212 L225 258 L175 258 Z" fill="#881337" />
          <rect x="179" y="210" width="42" height="6" rx="3" fill="#fbbf24" />
          <rect x="175" y="253" width="50" height="4" rx="2" fill="#fbbf24" />
          <path d="M200 216 L200 255" stroke="#fbbf24" strokeWidth="1.5" opacity="0.6" />

          {/* Arms */}
          {/* Left arm */}
          <path d="M180 172 L168 214" stroke="#e56b2e" strokeWidth="10" strokeLinecap="round" />
          {/* Right arm holding gada */}
          <path d="M220 172 L239 196 L248 180" fill="none" stroke="#e56b2e" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

          {/* Torso */}
          <path d="M179 166 Q200 160 221 166 L218 212 L182 212 Z" fill="#e56b2e" />

          {/* Golden sacred thread (Janeu) */}
          <path d="M184 166 Q198 190 217 211" fill="none" stroke="#fde68a" strokeWidth="2.5" />

          {/* Garland / Mala */}
          <path d="M186 165 Q200 198 214 165" fill="none" stroke="#fbbf24" strokeWidth="4" strokeDasharray="4 2" />

          {/* Ears & Earrings */}
          <circle cx="182" cy="146" r="5" fill="#e56b2e" />
          <circle cx="218" cy="146" r="5" fill="#e56b2e" />
          <circle cx="181" cy="153" r="3" fill="#fbbf24" />
          <circle cx="219" cy="153" r="3" fill="#fbbf24" />

          {/* Head */}
          <circle cx="200" cy="146" r="17" fill="#e56b2e" />
          {/* Face snout */}
          <ellipse cx="200" cy="151" rx="10" ry="7" fill="#f7b179" />
          {/* Eyes */}
          <circle cx="194" cy="143" r="2" fill="#2b1206" />
          <circle cx="206" cy="143" r="2" fill="#2b1206" />
          {/* Tilak */}
          <path d="M200 132 L198 139 L202 139 Z" fill="#fde047" />
          <circle cx="200" cy="138" r="1.4" fill="#dc2626" />
          {/* Gentle smile */}
          <path d="M196 153 Q200 156 204 153" fill="none" stroke="#7c2d12" strokeWidth="1.5" strokeLinecap="round" />

          {/* Golden Crown (Mukut) */}
          <path d="M183 135 L188 118 L195 123 L200 104 L205 123 L212 118 L217 135 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1" />
          <rect x="182" y="133" width="36" height="5" rx="2.5" fill="#f59e0b" />
          <circle cx="200" cy="102" r="3" fill="#fde047" />

          {/* Gada (Mace) */}
          <g transform="rotate(14 248 180)">
            <line x1="248" y1="196" x2="248" y2="146" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
            <circle cx="248" cy="138" r="11" fill="#fbbf24" stroke="#b45309" strokeWidth="1.5" />
            <circle cx="248" cy="126" r="3" fill="#fde047" />
            <path d="M238 138 L258 138" stroke="#b45309" strokeWidth="1.2" opacity="0.6" />
          </g>
        </motion.g>
      </svg>

      <p className="text-4xl font-bold tabular-nums my-4" aria-live="polite">
        {count} / {TOTAL}
      </p>

      <div className="flex justify-center flex-wrap gap-3">
        <button
          type="button"
          onClick={noAudio ? () => setCount((c) => Math.min(TOTAL, c + 1)) : playing ? pause : play}
          disabled={done}
          className="flex items-center gap-2 bg-amber-400 text-[#1a0d08] font-bold px-8 py-3 rounded-full disabled:opacity-60"
        >
          {playing ? <Pause size={20} /> : <Play size={20} />}
          {done ? t('जाप पूर्ण 🙏', 'Jaap complete 🙏') : noAudio ? t('जाप गिनें', 'Count a chant') : playing ? t('रोकें', 'Pause') : t('जाप शुरू करें', 'Start jaap')}
        </button>
        <button type="button" onClick={restart} aria-label={t('फिर से', 'Restart')} className="border border-amber-400 rounded-full p-3">
          <RotateCcw size={20} />
        </button>
        {done && (
          <a
            href={`https://wa.me/?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-600 text-white font-bold px-6 py-3 rounded-full"
          >
            <Share2 size={18} />
            {t('शेयर करें', 'Share')}
          </a>
        )}
      </div>

      {done && (
        <p className="mt-4 text-amber-300 font-medium">
          {t('श्री सीताराम जाप पूर्ण हुआ 🙏', 'Shri Sitaram Jaap completed 🙏')}
        </p>
      )}
      {noAudio && <p className="mt-3 text-sm">{t('आवाज़ उपलब्ध नहीं है, बटन दबाकर जाप गिनें।', 'Audio is unavailable. Tap the button to count.')}</p>}
    </section>
  );
}
