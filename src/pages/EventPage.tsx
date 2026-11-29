import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { AppLink, useRouter } from '../context/RouterContext';

interface ParticleSpec {
  left: string;
  top: string;
  size: string;
  duration: number;
  xDrift: number;
  delay: number;
}

const DESTINY_NODES = [
  {
    year: '2009',
    title: 'Awal Mula',
    desc: 'Terlahir ke dunia.',
    icon: '👶',
    desktopPos: 'top-[50%] left-[5%]',
    isFuture: false,
  },
  {
    year: '2015',
    title: 'Aku masuk SD',
    desc: 'Awal mula tertarik kepada Voli.',
    icon: '🏐',
    desktopPos: 'top-[20%] left-[25%]',
    isFuture: false,
  },
  {
    year: '2021',
    title: 'Masuk SMP',
    desc: 'Nah disini masa masa smp masa masa beranjak remaja.',
    icon: '🏰',
    desktopPos: 'top-[60%] left-[45%]',
    isFuture: false,
  },
  {
    year: '2024',
    title: 'Masuk SMK',
    desc: 'Antara suka komputer sama Voli.',
    icon: '💻',
    desktopPos: 'top-[25%] left-[65%]',
    isFuture: false,
  },
  {
    year: 'Masa Depan',
    title: 'Atlet Voli',
    desc: 'Menjadi profesional',
    icon: '🔥',
    desktopPos: 'top-[50%] right-[12%]',
    isFuture: true,
  },
];

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export default function EventPage() {
  const { navigate } = useRouter();
  const targetBirthday = useMemo(() => new Date('2026-12-21T00:00:00+07:00').getTime(), []);
  const targetEnd2026 = useMemo(() => new Date('2026-12-31T23:59:59+07:00').getTime(), []);

  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isTimeUp: false,
  });
  const [endYearCountdown, setEndYearCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [soundOn, setSoundOn] = useState(false);
  const [toastMsg, setToastMsg] = useState<{ title: string; desc: string } | null>(null);
  const [shaking, setShaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const particles = useMemo<ParticleSpec[]>(
    () =>
      Array.from({ length: 40 }).map(() => ({
        left: `${100 * Math.random()}%`,
        top: `${100 * Math.random()}%`,
        size: `${3 * Math.random() + 1}px`,
        duration: 10 * Math.random() + 10,
        xDrift: 50 * Math.random() - 25,
        delay: 5 * Math.random(),
      })),
    []
  );

  useEffect(() => {
    const updateTimers = () => {
      const now = Date.now();
      const diffB = targetBirthday - now;
      if (diffB <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, isTimeUp: true });
      } else {
        setCountdown({
          days: Math.floor(diffB / 86400000),
          hours: Math.floor((diffB / 3600000) % 24),
          minutes: Math.floor((diffB / 60000) % 60),
          seconds: Math.floor((diffB / 1000) % 60),
          isTimeUp: false,
        });
      }

      const diffE = targetEnd2026 - now;
      if (diffE > 0) {
        setEndYearCountdown({
          days: Math.floor(diffE / 86400000),
          hours: Math.floor((diffE / 3600000) % 24),
          minutes: Math.floor((diffE / 60000) % 60),
          seconds: Math.floor((diffE / 1000) % 60),
        });
      }
    };
    updateTimers();
    const id = setInterval(updateTimers, 1000);
    return () => clearInterval(id);
  }, [targetBirthday, targetEnd2026]);

  const showNotice = (title: string, desc: string) => {
    setToastMsg({ title, desc });
    setTimeout(() => setToastMsg(null), 3000);
  };

  const toggleSound = () => {
    if (!audioRef.current) return;
    if (soundOn) {
      audioRef.current.pause();
      setSoundOn(false);
      showNotice('Suara Dijeda', 'Ambience hutan dihentikan sementara.');
    } else {
      audioRef.current.play().catch(() => {});
      setSoundOn(true);
      showNotice('Suara Dinyalakan', 'Selamat datang di hutan kastil.');
    }
  };

  const handleGateClick = () => {
    if (countdown.isTimeUp) {
      showNotice('Gerbang Terbuka!', 'Selamat datang di petualangan takdir.');
      document.getElementById('peta-takdir')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
      showNotice('Gerbang Masih Terkunci', 'Sabar ya, waktu yang ditentukan belum tiba.');
    }
  };

  return (
    <main className="relative min-h-screen text-amber-50 font-cinzel selection:bg-[#8b0000] selection:text-[#fcd34d] overflow-x-hidden">
      {/* Side Vertical Text */}
      <div className="fixed left-6 md:left-12 top-0 h-screen flex flex-col justify-center items-center z-40 pointer-events-none opacity-30">
        <motion.div
          animate={{ y: ['30%', '-30%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="flex flex-col items-center gap-2 text-[#d4af37]"
        >
          <span className="text-3xl md:text-4xl my-4 drop-shadow-md">❖</span>
          <div className="flex flex-col items-center text-xl md:text-2xl font-garamond italic tracking-widest drop-shadow-md">
            {'中世の私の誕生日'.split('').map((ch, idx) => (
              <span key={idx}>{ch}</span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="fixed right-6 md:right-12 top-0 h-screen flex flex-col justify-center items-center z-40 pointer-events-none opacity-30">
        <motion.div
          animate={{ y: ['-30%', '30%'] }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          className="flex flex-col items-center gap-2 text-[#d4af37]"
        >
          <div className="flex flex-col items-center text-xl md:text-2xl font-garamond italic tracking-widest drop-shadow-md">
            {'MEMORY 17TH'.split('').map((ch, idx) => (
              <span key={idx} className={ch === ' ' ? 'h-4' : ''}>
                {ch}
              </span>
            ))}
          </div>
          <span className="text-3xl md:text-4xl my-4 drop-shadow-md">❖</span>
        </motion.div>
      </div>

      {/* Castle Background + Banners */}
      <div
        style={{
          backgroundImage: 'url("/kastil.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
          imageRendering: 'pixelated',
        }}
        className="fixed inset-0 w-full h-full z-0 bg-[#0a0502] overflow-hidden pointer-events-none"
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/40 to-black/80 pointer-events-none" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((p, idx) => (
            <motion.div
              key={idx}
              className="absolute bg-[#fcd34d] rounded-full shadow-[0_0_8px_#d4af37]"
              style={{ width: p.size, height: p.size, left: p.left, top: p.top }}
              animate={{ y: [0, -150], x: [0, p.xDrift], opacity: [0, 0.8, 0] }}
              transition={{ duration: p.duration, repeat: Infinity, ease: 'linear', delay: p.delay }}
            />
          ))}
        </div>

        {/* Left Banner */}
        <div className="absolute top-0 left-8 md:left-16 z-20 pointer-events-none">
          <div className="absolute -top-4 left-1/2 w-32 h-12 border-t-2 border-gray-400 rounded-t-full -translate-x-1/2" />
          <div className="relative w-16 md:w-20 h-3 bg-[#1a1a1a] border border-[#d4af37] rounded-full flex justify-between items-center px-1 shadow-lg z-30">
            <div className="absolute -left-2 w-3 h-3 bg-[#d4af37] rotate-45" />
            <div className="absolute -right-2 w-3 h-3 bg-[#d4af37] rotate-45" />
          </div>
          <div className="relative -mt-1 ml-1 w-14 md:w-18 h-32 md:h-48 z-20 [perspective:1000px]">
            <div
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 90%, 50% 100%, 0 90%)' }}
              className="w-full h-full bg-[#8b0000] border-x-2 border-[#d4af37] shadow-xl flex flex-col items-center justify-start pt-4 banner-cloth-left relative"
            >
              <div
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 90%, 50% 100%, 0 90%)' }}
                className="absolute inset-1 border border-black/30 pointer-events-none"
              />
              <span className="text-[#d4af37] text-2xl mt-4 drop-shadow-md">⚜</span>
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Right Banner */}
        <div className="absolute top-0 right-8 md:right-16 z-20 pointer-events-none">
          <div className="absolute -top-4 left-1/2 w-32 h-12 border-t-2 border-gray-400 rounded-t-full -translate-x-1/2" />
          <div className="relative w-16 md:w-20 h-3 bg-[#1a1a1a] border border-[#d4af37] rounded-full flex justify-between items-center px-1 shadow-lg z-30">
            <div className="absolute -left-2 w-3 h-3 bg-[#d4af37] rotate-45" />
            <div className="absolute -right-2 w-3 h-3 bg-[#d4af37] rotate-45" />
          </div>
          <div className="relative -mt-1 ml-1 w-14 md:w-18 h-32 md:h-48 z-20 [perspective:1000px]">
            <div
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 90%, 50% 100%, 0 90%)' }}
              className="w-full h-full bg-[#8b0000] border-x-2 border-[#d4af37] shadow-xl flex flex-col items-center justify-start pt-4 banner-cloth-right relative"
            >
              <div
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 90%, 50% 100%, 0 90%)' }}
                className="absolute inset-1 border border-black/30 pointer-events-none"
              />
              <span className="text-[#d4af37] text-2xl mt-4 drop-shadow-md">⚜</span>
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Back to Portfolio Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-6 left-6 z-50 px-4 py-2 bg-black/80 border border-[#d4af37]/50 text-[#d4af37] hover:bg-black hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] transition-all text-xs md:text-sm tracking-widest backdrop-blur-md rounded-sm"
      >
        ← PORTOFOLIO
      </button>

      {/* Sound Button */}
      <button
        onClick={toggleSound}
        style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999 }}
        className="pointer-events-auto px-4 py-2 bg-black/80 border border-[#d4af37]/50 text-[#d4af37] hover:bg-black hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] transition-all text-sm tracking-widest backdrop-blur-md rounded-sm"
      >
        {soundOn ? '❖ SUARA: NYALA' : '❖ SUARA: MATI'}
      </button>
      <audio ref={audioRef} src="/ambience.mp3" loop />

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-6 right-6 z-[9999] w-full max-w-sm bg-[#1a120b]/95 backdrop-blur-md border-2 border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.4)] rounded-sm p-4">
          <p className="text-[#fcd34d] font-cinzel font-bold text-base tracking-wider leading-tight">
            {toastMsg.title}
          </p>
          <p className="text-amber-100/70 font-garamond italic text-sm mt-1">{toastMsg.desc}</p>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="max-w-4xl w-full flex flex-col items-center text-center space-y-8"
        >
          <div className="space-y-2">
            <motion.h1
              animate={{
                textShadow: [
                  '0px 0px 10px rgba(212,175,55,0.3)',
                  '0px 0px 30px rgba(212,175,55,0.8)',
                  '0px 0px 10px rgba(212,175,55,0.3)',
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[0.15em] text-[#fcd34d] leading-tight"
            >
              中世の私の誕生日
            </motion.h1>
            <div className="flex items-center justify-center gap-4 opacity-70 py-2">
              <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-[#d4af37]" />
              <span className="text-[#d4af37] text-xl">❖</span>
              <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-[#d4af37]" />
            </div>
            <p className="text-amber-100/80 text-xl md:text-2xl max-w-xl mx-auto tracking-wide font-garamond italic leading-relaxed">
              {countdown.isTimeUp
                ? 'Waktu telah tiba. Gerbang kerajaan siap dibuka.'
                : 'Sebuah warisan kuno sedang menunggumu di balik gerbang.'}
            </p>
          </div>

          <div className="relative mt-12 group [perspective:1000px]">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:-translate-y-4 pointer-events-none z-30">
              <div className="bg-[#1a120b] border-2 border-[#d4af37] px-8 py-3 rounded-sm shadow-[0_0_30px_rgba(212,175,55,0.6)] relative text-center">
                <p className="text-[#fcd34d] font-garamond text-xl md:text-2xl italic whitespace-nowrap">
                  Senin, 21 Desember 2026
                </p>
                <p className="text-amber-100/60 font-garamond text-sm md:text-base mt-1">
                  Pukul 00:00 WIB
                </p>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#1a120b] border-b-2 border-r-2 border-[#d4af37] transform rotate-45" />
              </div>
            </div>

            <div className="flex justify-center gap-3 md:gap-6 transition-all duration-500 group-hover:-translate-y-2">
              {[
                { label: 'Hari', value: countdown.days },
                { label: 'Jam', value: countdown.hours },
                { label: 'Menit', value: countdown.minutes },
                { label: 'Detik', value: countdown.seconds },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center relative">
                  <div className="relative w-16 h-24 md:w-24 md:h-32 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border border-[#d4af37]/40 flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-500 group-hover:border-[#d4af37] group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                    <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-[#d4af37]/60" />
                    <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-[#d4af37]/60" />
                    <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-[#d4af37]/60" />
                    <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-[#d4af37]/60" />
                    <span className="text-3xl md:text-5xl font-cinzel text-[#fcd34d] drop-shadow-[0_0_10px_rgba(212,175,55,0.5)] transition-transform duration-500 group-hover:scale-110">
                      {pad2(item.value)}
                    </span>
                  </div>
                  <span className="mt-3 text-sm md:text-base text-[#d4af37] tracking-[0.2em] uppercase font-garamond transition-all duration-500 group-hover:text-[#fcd34d]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={handleGateClick}
              className={`px-10 py-4 font-cinzel text-sm md:text-base tracking-[0.2em] transition-all duration-700 border rounded-sm ${
                shaking ? 'animate-shake' : ''
              } ${
                countdown.isTimeUp
                  ? 'bg-[#8b0000]/80 border-[#d4af37] text-[#fcd34d] hover:bg-[#8b0000] hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] cursor-pointer'
                  : 'bg-black/50 border-[#d4af37]/20 text-amber-900/50 cursor-not-allowed'
              }`}
            >
              {countdown.isTimeUp ? 'BUKA GERBANG' : 'TERKUNCI'}
            </button>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 text-[#d4af37]/60 flex flex-col items-center gap-1 font-garamond"
        >
          <span className="text-sm tracking-widest uppercase">Gulir ke Bawah</span>
          <span className="text-2xl">↓</span>
        </motion.div>
      </section>

      {/* PETA TAKDIR */}
      <section
        id="peta-takdir"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-[#0a0502] overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-wood.png')] opacity-40 mix-blend-multiply pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1 }}
          className="relative z-10 w-full max-w-[1200px]"
        >
          <div className="text-center mb-8 relative z-20">
            <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-[#d4af37] tracking-widest drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]">
              PETA TAKDIR
            </h2>
          </div>

          <div className="relative bg-[#e6d5b8] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-4 border-[#3e2723] rounded-sm overflow-hidden md:aspect-[21/9]">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49.8%,rgba(92,64,51,0.15)_50%,transparent_50.2%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_49.8%,rgba(92,64,51,0.15)_50%,transparent_50.2%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] opacity-60 mix-blend-multiply pointer-events-none" />

            <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-[#5c4033] rounded-tl-sm pointer-events-none z-20" />
            <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-[#5c4033] rounded-tr-sm pointer-events-none z-20" />
            <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-[#5c4033] rounded-bl-sm pointer-events-none z-20" />
            <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-[#5c4033] rounded-br-sm pointer-events-none z-20" />

            {/* Decorative SVGs */}
            <div className="absolute top-[10%] left-[5%] opacity-30 pointer-events-none w-48 h-32">
              <svg viewBox="0 0 200 100" className="w-full h-full stroke-[#5c4033] stroke-2 fill-none">
                <path d="M 10,90 L 50,20 L 90,90" />
                <path d="M 40,45 L 50,35 L 60,45" />
                <path d="M 60,90 L 110,10 L 160,90" />
                <path d="M 95,40 L 110,25 L 125,40" />
              </svg>
            </div>
            <div className="absolute bottom-[10%] right-[20%] opacity-30 pointer-events-none w-40 h-40">
              <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#5c4033] stroke-2 fill-none">
                <polygon points="30,80 15,50 25,50 10,25 50,25 35,50 45,50" />
                <path d="M 30,80 L 30,90" />
                <polygon points="70,70 55,40 65,40 50,15 90,15 75,40 85,40" />
              </svg>
            </div>
            <div className="absolute top-[15%] right-[5%] opacity-20 pointer-events-none w-48 h-32">
              <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#5c4033] stroke-2 fill-none">
                <path d="M 10,80 Q 20,50 30,70 T 50,60 T 70,70 T 90,40" />
                <path d="M 90,40 L 80,35 L 85,45 Z" fill="#5c4033" />
                <path d="M 10,80 Q 0,90 5,70" />
              </svg>
            </div>
            <div className="absolute bottom-10 right-10 w-24 h-24 opacity-30 pointer-events-none hidden md:block">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-[#3e2723]">
                <polygon points="50,0 55,45 100,50 55,55 50,100 45,55 0,50 45,45" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="#3e2723" strokeWidth="2" />
              </svg>
            </div>

            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block"
              preserveAspectRatio="none"
            >
              <path
                d="M 150,350 C 250,200 450,400 600,250 C 750,100 850,300 1050,150"
                fill="none"
                stroke="#8b0000"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="0 12"
                opacity="0.5"
              />
            </svg>

            {/* Desktop Map Nodes */}
            <div className="relative w-full h-full hidden md:block z-10 min-h-[380px]">
              {DESTINY_NODES.map((node, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: idx * 0.2 }}
                  className={`absolute ${node.desktopPos} w-64 group`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={
                        node.isFuture
                          ? 'w-12 h-12 shrink-0 bg-[#8b0000] border-2 border-[#d4af37] rounded-full flex items-center justify-center shadow-lg z-10 animate-pulse group-hover:scale-110 transition-transform'
                          : 'w-10 h-10 shrink-0 bg-[#d4c4a8] border-2 border-[#5c4033] rounded-full flex items-center justify-center shadow-sm z-10 group-hover:scale-110 transition-transform'
                      }
                    >
                      <span className={node.isFuture ? 'text-xl' : 'text-lg'}>{node.icon}</span>
                    </div>
                    <div className="font-garamond">
                      <h3 className="text-[#8b0000] font-bold text-2xl leading-none mb-1">
                        {node.year}
                      </h3>
                      <h4 className="text-[#3e2723] font-bold text-xl leading-none">
                        {node.title}
                      </h4>
                      <p className="text-[#5c4033] italic text-sm mt-1">{node.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mobile Vertical Timeline */}
            <div className="md:hidden w-full h-full flex flex-col gap-8 py-4 z-10 relative">
              <div className="absolute left-6 top-0 bottom-0 w-1 border-l-4 border-dotted border-[#8b0000] opacity-40" />
              {DESTINY_NODES.map((node, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <div
                    className={
                      node.isFuture
                        ? 'w-12 h-12 shrink-0 bg-[#8b0000] border-2 border-[#d4af37] rounded-full flex items-center justify-center z-10 animate-pulse'
                        : 'w-12 h-12 shrink-0 bg-[#d4c4a8] border-2 border-[#5c4033] rounded-full flex items-center justify-center z-10'
                    }
                  >
                    <span className="text-xl">{node.icon}</span>
                  </div>
                  <div className="font-garamond">
                    <h3 className="text-[#8b0000] font-bold text-lg">{node.year}</h3>
                    <h4 className="text-[#3e2723] font-bold text-base">{node.title}</h4>
                    <p className="text-[#5c4033] text-sm italic">{node.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Berakhirnya 2026 Section */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 md:p-12 bg-[#0a0502] overflow-hidden border-t border-[#d4af37]/20">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-40 mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.15)_0%,_transparent_60%)] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="relative z-10 max-w-4xl w-full flex flex-col items-center text-center"
        >
          <h2 className="text-5xl md:text-7xl font-cinzel font-black text-transparent bg-clip-text bg-gradient-to-b from-[#fcd34d] to-[#8b6508] tracking-widest drop-shadow-[0_4px_4px_rgba(0,0,0,1)] mb-4">
            berakhirnya 2026
          </h2>
          <p className="text-amber-100/50 font-garamond text-2xl italic mb-12">
            Terimakasih untuk 2026 ini...
          </p>

          <div className="flex justify-center gap-4 md:gap-8 mb-16">
            {[
              { label: 'Hari', value: endYearCountdown.days },
              { label: 'Jam', value: endYearCountdown.hours },
              { label: 'Menit', value: endYearCountdown.minutes },
              { label: 'Detik', value: endYearCountdown.seconds },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-20 h-28 md:w-28 md:h-36 bg-[#1a120b] border-2 border-[#d4af37]/50 rounded-md flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.8)] relative overflow-hidden group">
                  <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-[#d4af37]" />
                  <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-[#d4af37]" />
                  <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-[#d4af37]" />
                  <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-[#d4af37]" />
                  <span className="text-4xl md:text-6xl font-cinzel text-[#fcd34d] drop-shadow-[0_0_15px_rgba(212,175,55,0.6)]">
                    {pad2(item.value)}
                  </span>
                </div>
                <span className="mt-4 text-sm md:text-lg text-[#d4af37] font-garamond tracking-widest uppercase">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <p className="text-amber-200/50 font-garamond text-lg md:text-xl italic max-w-2xl leading-relaxed">
            &quot;Tahun 2026 adalah sebuah perjalanan hidup yang sangat berarti yang pernah aku
            jalani.&quot;
          </p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-[#050302] border-t border-[#d4af37]/20 pt-16 pb-8 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <h3 className="text-3xl font-cinzel font-bold text-[#fcd34d] tracking-widest mb-4 drop-shadow-md">
                magical world
              </h3>
              <p className="text-amber-100/60 font-garamond italic text-lg leading-relaxed max-w-sm">
                semoga aku menjadi manusia yang lebih baik lagi Aamiin...
              </p>
              <div className="flex gap-4 mt-6">
                <a
                  href="https://github.com/hafiizh-kaoruko"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1a120b] transition-all rounded-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/yuna.beatrice/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1a120b] transition-all rounded-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-cinzel text-[#d4af37] mb-4 tracking-widest">
                Eksplorasi
              </h4>
              <ul className="space-y-3 font-garamond text-lg text-amber-100/70">
                <li>
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="hover:text-[#fcd34d] transition-colors"
                  >
                    Gerbang Utama
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      document.getElementById('peta-takdir')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="hover:text-[#fcd34d] transition-colors"
                  >
                    Peta Takdir
                  </button>
                </li>
                <li>
                  <AppLink href="/" className="hover:text-[#fcd34d] transition-colors">
                    Kembali ke Portofolio
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-cinzel text-[#d4af37] mb-4 tracking-widest">Informasi</h4>
              <ul className="space-y-3 font-garamond text-lg text-amber-100/70">
                <li>
                  website utama: <span className="text-[#fcd34d]">hafzdev.web.id</span>
                </li>
                <li>
                  Lokasi: <span className="text-[#fcd34d]">Di planet mars</span>
                </li>
                <li>
                  Tahun Credit: <span className="text-[#fcd34d]">2026</span>
                </li>
                <li>
                  Status: <span className="text-[#fcd34d]">masih sekolah</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-amber-900/60 font-cinzel text-sm tracking-widest">
              © 2026 hafzdev.web.id. ALL RIGHTS RESERVED.
            </p>
            <p className="text-amber-100/40 font-garamond italic text-sm">
              &quot;Aku akan menguasai dunia menggunakan ilmu sihirku hahaha. bercanda :)&quot;
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
