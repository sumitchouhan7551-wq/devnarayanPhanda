import { useEffect, useRef, useState } from 'react';
import { Link, Navigate } from 'react-router';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useJaapOn } from '../useJaap';
import { useLang } from '../i18n';

const TOTAL = 108;
const AUDIO = `${import.meta.env.BASE_URL}sitaram.mp3`;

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
  const [noAudio, setNoAudio] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const done = count >= TOTAL;

  useEffect(() => () => audio.current?.pause(), []);
  // stop if admin hides the page while it is playing
  useEffect(() => {
    if (on === false) audio.current?.pause();
  }, [on]);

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
    setCount(0);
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

  return (
    <section className="py-10 min-h-screen text-center bg-[#1a0d08] text-amber-100">
      <h2 className="text-4xl font-bold text-amber-300 mb-4">श्री सीताराम</h2>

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
        <motion.text
          key={count}
          x="200"
          y="205"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="110"
          fill="#fbbf24"
          initial={still ? false : { scale: 1.15, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{ originX: '50%', originY: '50%' }}
        >
          ॐ
        </motion.text>
      </svg>

      <p className="text-4xl font-bold tabular-nums my-4" aria-live="polite">
        {count} / {TOTAL}
      </p>

      <div className="flex justify-center gap-3">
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
      </div>
      {noAudio && <p className="mt-3 text-sm">{t('आवाज़ उपलब्ध नहीं है, बटन दबाकर जाप गिनें।', 'Audio is unavailable. Tap the button to count.')}</p>}
    </section>
  );
}
