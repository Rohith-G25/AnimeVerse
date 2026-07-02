import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="w-full min-h-[75vh] flex flex-col items-center justify-center text-center px-6 gap-6 max-w-lg mx-auto">
      {/* Visual icon */}
      <div className="w-24 h-24 rounded-3xl overflow-hidden border border-white/10 flex items-center justify-center relative animate-float shadow-2xl">
        <img src="/logo.jpg" alt="AnimeVerse Logo" className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-[10px] font-black uppercase tracking-widest text-red-500 text-glow">
          Status: 404 - Lost in Space
        </span>
        <h1 className="text-3xl font-black text-white uppercase tracking-tight">
          Portal Unreachable
        </h1>
        <p className="text-xs text-neutral-400 leading-relaxed max-w-sm mt-2">
          The dimension path you entered was either collapsed, deleted, or was never created. Let's return you to coordinates.
        </p>
      </div>

      <Link
        to="/"
        className="px-6 py-3 rounded-full bg-gradient-to-r from-anime-primary to-anime-secondary text-dark-950 font-black text-xs uppercase shadow-[0_0_20px_var(--anime-glow)] hover:scale-105 transition-all duration-300"
      >
        Return to Home Station
      </Link>
    </div>
  );
}
