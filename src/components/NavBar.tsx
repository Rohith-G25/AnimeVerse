import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Compass, Info, Heart, Sparkles, Menu, X, Trash2 } from 'lucide-react';
import { api } from '../services/api';

export default function NavBar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [surpriseLoading, setSurpriseLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Load favorites
  const loadFavorites = () => {
    try {
      const stored = localStorage.getItem('animeverse_favorites');
      if (stored) {
        setFavorites(JSON.parse(stored));
      } else {
        setFavorites([]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const checkUserAuth = () => {
    try {
      const stored = localStorage.getItem('animeverse_user');
      if (stored) {
        setUser(JSON.parse(stored));
      } else {
        setUser(null);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadFavorites();
    checkUserAuth();
    window.addEventListener('favorites-updated', loadFavorites);
    window.addEventListener('auth-status-changed', checkUserAuth);
    return () => {
      window.removeEventListener('favorites-updated', loadFavorites);
      window.removeEventListener('auth-status-changed', checkUserAuth);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  const handleRandomAnime = async () => {
    if (surpriseLoading) return;
    setSurpriseLoading(true);
    try {
      const random = await api.getRandomAnime();
      navigate(`/anime/${random.mal_id}`);
      setIsMobileMenuOpen(false);
    } catch (error) {
      console.error(error);
    } finally {
      setSurpriseLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('animeverse_user');
    setUser(null);
    window.dispatchEvent(new Event('auth-status-changed'));
    navigate('/');
  };

  const removeFavorite = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    e.preventDefault();
    const updated = favorites.filter(f => f.mal_id !== id);
    localStorage.setItem('animeverse_favorites', JSON.stringify(updated));
    setFavorites(updated);
    window.dispatchEvent(new Event('favorites-updated'));
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full glass-card border-b border-white/5 py-5 px-6 md:px-12 flex items-center justify-between">
      {/* Brand Logo */}
      <Link to="/" className="flex items-center gap-3.5 group">
        <div className="w-11 h-11 rounded-2xl overflow-hidden flex items-center justify-center shadow-lg shadow-glow group-hover:scale-105 transition-transform duration-300 border border-white/10">
          <img src="/logo.jpg" alt="AnimeVerse Logo" className="w-full h-full object-cover" />
        </div>
        <span className="text-2xl font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-100 to-anime-accent group-hover:text-glow transition-all duration-300">
          Anime<span className="text-anime-primary">Verse</span>
        </span>
      </Link>

      {/* Navigation Desktop Links */}
      <div className="hidden lg:flex items-center gap-10 text-sm font-semibold tracking-wide uppercase">
        <Link
          to="/"
          className={`hover:text-anime-primary transition-colors flex items-center gap-2 ${
            isActive('/') ? 'text-anime-primary text-glow' : 'text-neutral-400'
          }`}
        >
          <Compass className="w-4 h-4" /> Home
        </Link>
        <Link
          to="/browse"
          className={`hover:text-anime-primary transition-colors flex items-center gap-2 ${
            isActive('/browse') ? 'text-anime-primary text-glow' : 'text-neutral-400'
          }`}
        >
          <Compass className="w-4 h-4" /> Browse
        </Link>
        <Link
          to="/about"
          className={`hover:text-anime-primary transition-colors flex items-center gap-2 ${
            isActive('/about') ? 'text-anime-primary text-glow' : 'text-neutral-400'
          }`}
        >
          <Info className="w-4 h-4" /> About
        </Link>
      </div>

      {/* Search Input Box */}
      <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative w-64 xl:w-80">
        <input
          type="text"
          placeholder="Search anime gateways..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-dark-900/60 border border-white/10 rounded-full py-2.5 pl-4.5 pr-11 text-xs focus:outline-none focus:border-anime-primary focus:ring-1 focus:ring-anime-primary focus:bg-dark-900 transition-all duration-300"
        />
        <button type="submit" className="absolute right-3.5 text-neutral-400 hover:text-anime-primary transition-colors">
          <Search className="w-4.5 h-4.5" />
        </button>
      </form>

      {/* Action Buttons */}
      <div className="hidden md:flex items-center gap-4">
        {/* Surprise Me */}
        <button
          onClick={handleRandomAnime}
          disabled={surpriseLoading}
          className="px-5 py-2.5 rounded-full border border-anime-primary/20 hover:border-anime-primary bg-anime-primary/10 text-anime-primary text-xs font-bold flex items-center gap-2 hover:bg-anime-primary/25 hover:shadow-glow transition-all duration-300 disabled:opacity-50"
        >
          <Sparkles className={`w-4 h-4 ${surpriseLoading ? 'animate-spin' : ''}`} />
          {surpriseLoading ? 'Summoning...' : 'Surprise Me'}
        </button>

        {/* Favorites Drawer Toggle */}
        <div className="relative">
          <button
            onClick={() => {
              setIsFavoritesOpen(!isFavoritesOpen);
            }}
            className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:border-red-500/50 hover:bg-red-950/20 text-neutral-300 hover:text-red-400 transition-all duration-300 relative"
          >
            <Heart className="w-4.5 h-4.5" />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-bold w-5.5 h-5.5 rounded-full flex items-center justify-center border border-dark-950 animate-bounce">
                {favorites.length}
              </span>
            )}
          </button>

          {/* Favorites Dropdown Card */}
          {isFavoritesOpen && (
            <div className="absolute right-0 mt-3.5 w-80 glass-card rounded-2xl p-4 shadow-2xl z-50 border border-white/10 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
                <span className="text-xs font-bold text-neutral-300 flex items-center gap-1.5 font-black uppercase tracking-wider">
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" /> Favorites ({favorites.length})
                </span>
                <button
                  onClick={() => setIsFavoritesOpen(false)}
                  className="text-neutral-500 hover:text-white transition-colors"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {favorites.length === 0 ? (
                <div className="py-8 text-center text-xs text-neutral-500">
                  Bookmarks is currently empty.
                </div>
              ) : (
                <div className="max-h-64 overflow-y-auto space-y-2 pr-1 no-scrollbar">
                  {favorites.map((anime) => (
                    <Link
                      key={anime.mal_id}
                      to={`/anime/${anime.mal_id}`}
                      onClick={() => setIsFavoritesOpen(false)}
                      className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/5 transition-all group"
                    >
                      <img
                        src={anime.images?.jpg?.image_url}
                        alt={anime.title}
                        className="w-10 h-14 object-cover rounded-lg border border-white/10"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-neutral-200 truncate group-hover:text-anime-primary transition-colors">
                          {anime.title}
                        </p>
                        <p className="text-[10px] text-neutral-400 mt-1 truncate">
                          {anime.genres?.map((g: any) => g.name).join(', ') || 'Anime'}
                        </p>
                      </div>
                      <button
                        onClick={(e) => removeFavorite(e, anime.mal_id)}
                        className="p-1.5 text-neutral-500 hover:text-red-400 hover:bg-red-950/30 rounded-lg transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* User Account Controls */}
        {user ? (
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full pl-3.5 pr-1.5 py-1.5 hover:border-anime-primary/40 transition-all duration-300">
            <span className="text-xs font-bold text-neutral-300">
              Hi, <span className="text-anime-primary">{user.fullName.split(' ')[0]}</span>
            </span>
            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-full bg-anime-primary text-dark-950 text-[10px] font-black uppercase tracking-wider hover:opacity-90 hover:shadow-glow transition-all"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            state={{ from: location.pathname }}
            className="px-5 py-2.5 rounded-full border border-anime-primary/20 hover:border-anime-primary bg-dark-900 text-anime-primary text-xs font-bold hover:shadow-glow transition-all duration-300"
          >
            Sign In
          </Link>
        )}
      </div>

      {/* Mobile Menu Actions */}
      <div className="flex items-center gap-2 lg:hidden">
        {/* Favorites trigger for mobile */}
        <button
          onClick={() => {
            setIsFavoritesOpen(!isFavoritesOpen);
            setIsMobileMenuOpen(false);
          }}
          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-neutral-300 relative"
        >
          <Heart className="w-4 h-4" />
          {favorites.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-dark-950">
              {favorites.length}
            </span>
          )}
        </button>

        <button
          onClick={() => {
            setIsMobileMenuOpen(!isMobileMenuOpen);
            setIsFavoritesOpen(false);
          }}
          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-neutral-300"
        >
          {isMobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
        </button>
      </div>

      {/* Mobile Favorites Dropdown */}
      {isFavoritesOpen && (
        <div className="absolute right-6 top-16 w-72 glass-card rounded-2xl p-4 shadow-2xl z-50 border border-white/10 md:hidden animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
            <span className="text-xs font-bold text-neutral-300 flex items-center gap-1.5 uppercase font-black tracking-wider">
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> Favorites ({favorites.length})
            </span>
            <button
              onClick={() => setIsFavoritesOpen(false)}
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {favorites.length === 0 ? (
            <div className="py-6 text-center text-xs text-neutral-500">
              No favorites saved yet.
            </div>
          ) : (
            <div className="max-h-60 overflow-y-auto space-y-2 pr-1 no-scrollbar">
              {favorites.map((anime) => (
                <Link
                  key={anime.mal_id}
                  to={`/anime/${anime.mal_id}`}
                  onClick={() => setIsFavoritesOpen(false)}
                  className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/5 transition-all group"
                >
                  <img
                    src={anime.images?.jpg?.image_url}
                    alt={anime.title}
                    className="w-8 h-12 object-cover rounded-lg border border-white/10"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-neutral-200 truncate">
                      {anime.title}
                    </p>
                  </div>
                  <button
                    onClick={(e) => removeFavorite(e, anime.mal_id)}
                    className="p-1 text-neutral-500 hover:text-red-400 rounded-lg"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}



      {/* Mobile Nav Drawer */}
      {isMobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full glass-card border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl z-40 lg:hidden animate-fade-in">
          {/* Mobile Search Form */}
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search anime gateways..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-dark-900/80 border border-white/10 rounded-full py-2.5 pl-4 pr-12 text-sm focus:outline-none focus:border-anime-primary"
            />
            <button type="submit" className="absolute right-4 top-3 text-neutral-400">
              <Search className="w-4.5 h-4.5" />
            </button>
          </form>

          {/* Links */}
          <div className="flex flex-col gap-4 text-base font-semibold uppercase tracking-wider">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`hover:text-anime-primary transition-colors flex items-center gap-2 ${
                isActive('/') ? 'text-anime-primary' : 'text-neutral-400'
              }`}
            >
              <Compass className="w-4 h-4" /> Home
            </Link>
            <Link
              to="/browse"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`hover:text-anime-primary transition-colors flex items-center gap-2 ${
                isActive('/browse') ? 'text-anime-primary' : 'text-neutral-400'
              }`}
            >
              <Compass className="w-4 h-4" /> Browse
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`hover:text-anime-primary transition-colors flex items-center gap-2 ${
                isActive('/about') ? 'text-anime-primary' : 'text-neutral-400'
              }`}
            >
              <Info className="w-4 h-4" /> About
            </Link>
          </div>

          <hr className="border-white/5" />

          {/* Surprise Me (mobile) */}
          <button
            onClick={handleRandomAnime}
            disabled={surpriseLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-anime-primary to-anime-accent text-dark-950 font-black text-sm flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Sparkles className={`w-4.5 h-4.5 ${surpriseLoading ? 'animate-spin' : ''}`} />
            {surpriseLoading ? 'Summoning Gate...' : 'Surprise Me'}
          </button>

          <hr className="border-white/5" />

          {/* User Account Controls (mobile) */}
          {user ? (
            <div className="flex flex-col gap-3">
              <div className="text-sm font-bold text-center text-neutral-300">
                Hi, <span className="text-anime-primary">{user.fullName}</span>
              </div>
              <button
                onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-3 rounded-xl border border-red-500/25 bg-red-950/10 text-red-400 font-black text-sm uppercase tracking-wider transition-all"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              state={{ from: location.pathname }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-anime-primary to-anime-accent text-dark-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:shadow-glow transition-all"
            >
              Sign In / Register
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
