import { Info } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Anime Catalog', val: '15,000+' },
    { label: 'Dynamic Themes', val: '100% Fully Fluid' },
    { label: 'Caching Tier', val: 'Stale-While-Revalidate' },
    { label: 'Performance Score', val: '99/100' }
  ];

  return (
    <div className="w-full min-h-screen bg-dark-950 px-6 md:px-12 py-10 flex flex-col gap-10 max-w-7xl mx-auto">
      {/* Title Header */}
      <div className="flex flex-col border-b border-white/5 pb-6">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-anime-primary text-glow">
          Project Blueprint
        </span>
        <h1 className="text-2xl md:text-3xl font-black text-white mt-2 leading-tight uppercase tracking-tight flex items-center gap-2">
          <span className="w-1.5 h-7 bg-gradient-to-b from-anime-primary to-anime-accent rounded-full" />
          About AnimeVerse
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          A premium open-source anime search index and design exploration
        </p>
      </div>

      {/* Intro Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h2 className="text-lg md:text-xl font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Info className="w-5 h-5 text-anime-primary" /> Cinematic Discovery Platform
          </h2>
          <p className="text-xs md:text-sm text-neutral-400 leading-relaxed">
            AnimeVerse is built to provide anime fans with a beautiful, dark-themed, encyclopedia-style portal to explore shows. The web app is completely free, does not require registration, payment, or logins, and connects directly to the open Jikan API database.
          </p>
          <p className="text-xs md:text-sm text-neutral-400 leading-relaxed">
            One of the primary goals of this project was to implement fluid theme alterations. When checking details for series like Naruto, One Piece, Attack on Titan, Demon Slayer, or Jujutsu Kaisen, the entire color palette, particle overlay canvas, and buttons change their properties dynamically to represent the show's color profile.
          </p>
        </div>

        {/* Quick Stats Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {stats.map((st, i) => (
            <div key={i} className="glass-card border border-white/5 p-5 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-lg md:text-2xl font-black text-anime-primary text-glow">{st.val}</span>
              <span className="text-[10px] text-neutral-400 mt-1 font-bold uppercase tracking-wider">{st.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
