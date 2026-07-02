import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-dark-950 border-t border-white/5 py-12 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand details */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center shadow-lg border border-white/5">
              <img src="/logo.jpg" alt="AnimeVerse Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-xl font-bold tracking-wider text-white">
              Anime<span className="text-anime-primary">Verse</span>
            </span>
          </div>
          <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">
            Discover your next legendary adventure. AnimeVerse is an immersive encyclopedia and discovery interface. Seamlessly search, explore categories, and experience custom themes tailored to each title.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-3">
          <span className="text-neutral-300 font-bold text-xs uppercase tracking-wider">Explore</span>
          <Link to="/" className="text-neutral-400 hover:text-anime-primary text-xs transition-colors">Home</Link>
          <Link to="/browse" className="text-neutral-400 hover:text-anime-primary text-xs transition-colors">Browse Anime</Link>
          <Link to="/about" className="text-neutral-400 hover:text-anime-primary text-xs transition-colors">About AnimeVerse</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-neutral-500">
          © {new Date().getFullYear()} AnimeVerse. Built for fans, powered by community data.
        </p>
        <p className="text-[10px] text-neutral-500 flex items-center gap-1">
          Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for the Anime Community.
        </p>
      </div>
    </footer>
  );
}
