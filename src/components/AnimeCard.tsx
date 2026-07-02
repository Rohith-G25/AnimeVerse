import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Heart, Play } from 'lucide-react';
import type { Anime } from '../types';

interface AnimeCardProps {
  anime: Anime;
}

export default function AnimeCard({ anime }: AnimeCardProps) {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    const checkFavorite = () => {
      try {
        const stored = localStorage.getItem('animeverse_favorites');
        if (stored) {
          const list = JSON.parse(stored);
          setIsFavorited(list.some((item: any) => item.mal_id === anime.mal_id));
        }
      } catch (e) {
        console.error(e);
      }
    };
    checkFavorite();
    window.addEventListener('favorites-updated', checkFavorite);
    return () => {
      window.removeEventListener('favorites-updated', checkFavorite);
    };
  }, [anime.mal_id]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    
    const userStored = localStorage.getItem('animeverse_user');
    if (!userStored) {
      navigate('/login', { state: { from: window.location.pathname } });
      return;
    }

    try {
      const stored = localStorage.getItem('animeverse_favorites');
      let list = stored ? JSON.parse(stored) : [];
      
      if (isFavorited) {
        list = list.filter((item: any) => item.mal_id !== anime.mal_id);
      } else {
        list.push(anime);
      }
      
      localStorage.setItem('animeverse_favorites', JSON.stringify(list));
      setIsFavorited(!isFavorited);
      window.dispatchEvent(new Event('favorites-updated'));
    } catch (err) {
      console.error('Error toggling favorites:', err);
    }
  };

  const imageSrc = anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&auto=format&fit=crop&q=60';

  return (
    <Link to={`/anime/${anime.mal_id}`}>
      <motion.div
        className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden glass-card cursor-pointer group shadow-lg"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{
          scale: 1.03,
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(var(--anime-glow-rgb, 16, 185, 129), 0.25)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Poster Image */}
        <img
          src={imageSrc}
          alt={anime.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

        {/* Favorite Icon */}
        <button
          onClick={toggleFavorite}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 z-20 ${
            isFavorited
              ? 'bg-red-600 border-red-600 text-white shadow-[0_0_10px_rgba(239,68,68,0.5)]'
              : 'bg-dark-950/80 border-white/10 text-neutral-400 hover:text-red-400 hover:border-red-500/50'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </button>

        {/* Rating Badge */}
        {anime.score && (
          <div className="absolute top-3 left-3 bg-dark-950/80 border border-white/10 px-2 py-1 rounded-lg flex items-center gap-1 backdrop-blur-md z-10">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            <span className="text-[10px] font-bold text-white">{anime.score.toFixed(1)}</span>
          </div>
        )}

        {/* Standard Info (Not Hovered) */}
        <div className="absolute bottom-0 inset-x-0 p-4 flex flex-col justify-end h-1/2 z-10 group-hover:translate-y-8 group-hover:opacity-0 transition-all duration-300">
          <p className="text-[10px] uppercase font-bold text-anime-primary tracking-widest truncate">
            {anime.type || 'TV'}
          </p>
          <h3 className="text-sm font-bold text-white mt-1 line-clamp-2 leading-snug group-hover:text-glow">
            {anime.title}
          </h3>
          <p className="text-[10px] text-neutral-400 mt-1 truncate">
            {(anime.genres || []).map(g => g.name).join(' • ') || 'Anime'}
          </p>
        </div>

        {/* Interactive Info (On Hover) */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute inset-0 p-4 bg-gradient-to-t from-dark-950 via-dark-950/90 to-dark-950/40 flex flex-col justify-end z-10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-[10px] uppercase font-semibold text-anime-primary tracking-widest mb-1">
                {anime.type || 'TV'} • {anime.year || anime.aired?.prop?.from?.year || 'TBA'}
              </span>
              <h3 className="text-sm font-black text-white leading-tight mb-2 line-clamp-2">
                {anime.title}
              </h3>
              
              {anime.synopsis && (
                <p className="text-[10px] text-neutral-400 leading-normal line-clamp-3 mb-4">
                  {anime.synopsis}
                </p>
              )}

              <div className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-300 mb-4">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">
                  {anime.episodes ? `${anime.episodes} EPS` : 'Airing'}
                </span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">
                  {(anime.duration && typeof anime.duration === 'string') ? anime.duration.split(' ')[0] : '24'} Min
                </span>
              </div>

              <div className="w-full py-2 rounded-xl bg-gradient-to-r from-anime-primary to-anime-secondary text-dark-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-[0_4px_15px_rgba(var(--anime-glow-rgb,16,185,129),0.3)]">
                <Play className="w-3.5 h-3.5 fill-current" />
                View Details
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </Link>
  );
}
