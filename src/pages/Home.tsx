import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, Play, Sparkles, ShieldAlert } from 'lucide-react';
import { api } from '../services/api';
import { ANIME_CATEGORIES, mockAnimeList } from '../data/mockData';
import AnimeCard from '../components/AnimeCard';
import Carousel from '../components/Carousel';
import SkeletonGrid from '../components/SkeletonGrid';
import InteractiveParticles from '../components/InteractiveParticles';

export default function Home() {
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState('');
  const [heroIndex, setHeroIndex] = useState(0);

  // Rotating hero slides (based on mock popular items for stable beautiful visual assets)
  const heroSlides = [
    {
      id: 40748, // Jujutsu Kaisen
      title: 'Jujutsu Kaisen',
      japanese: '呪術廻戦',
      genres: ['Action', 'Fantasy', 'Supernatural'],
      synopsis: 'Yuuji Itadori is a high schooler who swallows a cursed finger to save his friends, becoming host to Ryomen Sukuna, the legendary King of Curses. He must train at Tokyo Jujutsu High to defeat curses.',
      banner: '/images/jujutsu_kaisen_banner.png',
      score: 8.64,
      pattern: 'cursed' as const,
      color: '#6366f1'
    },
    {
      id: 21, // One Piece
      title: 'One Piece',
      japanese: 'ワンピース',
      genres: ['Action', 'Adventure', 'Fantasy'],
      synopsis: 'Monkey D. Luffy refuses to let anyone stand in his way to become the King of the Pirates. With his loyal crew, he navigates the dangerous Grand Line in search of the legendary treasure, One Piece.',
      banner: '/images/one_piece_banner.png',
      score: 8.72,
      pattern: 'wave' as const,
      color: '#0284c7'
    },
    {
      id: 38000, // Demon Slayer
      title: 'Demon Slayer: Kimetsu no Yaiba',
      japanese: '鬼滅の刃',
      genres: ['Action', 'Fantasy', 'Supernatural'],
      synopsis: 'Tanjiro Kamado trains to become a Demon Slayer after his family is slaughtered by demons and his sister, Nezuko, is turned into one. He searches for a cure to return her to human form.',
      banner: '/images/demon_slayer_banner.png',
      score: 8.49,
      pattern: 'flame' as const,
      color: '#e11d48'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Queries using TanStack React Query
  const { data: trending, isLoading: loadTrending, isError: errTrending } = useQuery({
    queryKey: ['trendingAnime'],
    queryFn: api.getTrendingAnime,
    staleTime: 1000 * 60 * 10, // Cache for 10 minutes
  });

  const { data: popular, isLoading: loadPopular } = useQuery({
    queryKey: ['popularAnime'],
    queryFn: api.getPopularAnime,
    staleTime: 1000 * 60 * 10,
  });

  const { data: recent, isLoading: loadRecent } = useQuery({
    queryKey: ['recentAnime'],
    queryFn: api.getRecentAnime,
    staleTime: 1000 * 60 * 10,
  });

  const { data: topRated, isLoading: loadTopRated } = useQuery({
    queryKey: ['topRatedAnime'],
    queryFn: api.getTopRatedAnime,
    staleTime: 1000 * 60 * 10,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  const activeHero = heroSlides[heroIndex];

  // Map genre name to ID for category search link (using MAL standard genre maps)
  const getGenreId = (name: string): number => {
    const map: Record<string, number> = {
      'Action': 1, 'Adventure': 2, 'Comedy': 4, 'Romance': 22, 'Fantasy': 10,
      'Horror': 14, 'Sci-Fi': 24, 'Isekai': 62, 'Shounen': 27, 'Shoujo': 25,
      'Sports': 30, 'Mystery': 7, 'Drama': 8, 'Slice of Life': 36,
      'Thriller': 41, 'Supernatural': 37, 'Historical': 13, 'Psychological': 40
    };
    return map[name] || 1;
  };

  return (
    <div className="w-full flex flex-col min-h-screen bg-dark-950 pb-16 overflow-x-hidden">
      {/* 1. Cinematic Rotating Hero Slider */}
      <div className="relative w-full h-[70vh] md:h-[85vh] flex items-center justify-start overflow-hidden">
        {/* Background Image Banner */}
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIndex}
            className="absolute inset-0 w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <img
              src={activeHero.banner}
              alt={activeHero.title}
              className="w-full h-full object-cover object-center scale-105"
            />
            {/* Ambient Particle System Overlaid */}
            <InteractiveParticles pattern={activeHero.pattern} primaryColor={activeHero.color} />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic Gradient Masks */}
        <div className="absolute inset-0 hero-side-overlay z-10" />
        <div className="absolute inset-0 hero-gradient-overlay z-10" />

        {/* Hero Info Text Content */}
        <div className="relative z-20 max-w-4xl px-6 md:px-12 mt-12 flex flex-col gap-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-anime-primary text-glow flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Featured Masterpiece
          </span>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white leading-tight tracking-tight uppercase">
                {activeHero.title}
              </h1>
              <p className="text-sm font-semibold text-neutral-400 mt-0.5 tracking-wider italic">
                {activeHero.japanese}
              </p>
              
              <div className="flex items-center gap-3 mt-3 text-xs text-neutral-300 font-bold">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>{activeHero.score} rating</span>
                </div>
                <span>•</span>
                <span>{activeHero.genres.join(' / ')}</span>
              </div>
              
              <p className="text-neutral-400 text-xs md:text-sm leading-relaxed max-w-xl mt-4 line-clamp-3">
                {activeHero.synopsis}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-4 mt-6">
            <Link
              to={`/anime/${activeHero.id}`}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-anime-primary to-anime-accent hover:shadow-[0_0_20px_rgba(var(--anime-glow-rgb,16,185,129),0.4)] text-dark-950 font-black text-xs uppercase flex items-center gap-2 hover:scale-105 transition-all duration-300"
            >
              <Play className="w-4 h-4 fill-current" /> View Details
            </Link>
          </div>
        </div>
        
        {/* Banner Nav Dots */}
        <div className="absolute bottom-8 right-6 md:right-12 z-30 flex items-center gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === heroIndex ? 'w-8 bg-anime-primary shadow-[0_0_10px_var(--anime-glow)]' : 'w-2.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2. Embedded Search Bar Section */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 -mt-10 relative z-30">
        <form onSubmit={handleSearch} className="w-full max-w-3xl mx-auto">
          <div className="relative w-full rounded-2xl glass-card border border-white/10 p-1.5 flex items-center shadow-2xl hover:border-anime-primary/40 focus-within:border-anime-primary transition-all duration-300">
            <input
              type="text"
              placeholder="Search over 15,000+ anime titles..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="flex-1 bg-transparent px-4 py-3.5 text-sm md:text-base text-white focus:outline-none placeholder-neutral-500"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-anime-primary to-anime-secondary text-dark-950 font-black text-xs uppercase flex items-center gap-2 hover:opacity-95 transition-all duration-300"
            >
              <Search className="w-4 h-4" /> Search
            </button>
          </div>
        </form>
      </div>

      {/* 3. Browse Categories Badges */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 mt-24">
        <div className="flex flex-col mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span className="w-1.5 h-7 bg-gradient-to-b from-anime-primary to-anime-secondary rounded-full" />
            Discover by Genres
          </h2>
          <p className="text-sm text-neutral-400 mt-2">Explore different stories and universes by genre themes</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-5">
          {ANIME_CATEGORIES.map((genre) => (
            <Link
              key={genre}
              to={`/category/${genre}?id=${getGenreId(genre)}`}
              className="glass-card hover:glass-card-hover p-5 rounded-2xl text-center cursor-pointer hover-shadow-glow hover:scale-[1.03] transition-all duration-300 group"
            >
              <span className="text-xs md:text-sm font-black text-neutral-400 group-hover:text-anime-primary transition-colors block uppercase tracking-wide">
                {genre}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* API rate limit warn bar if error loading trending */}
      {errTrending && (
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 mt-12">
          <div className="p-4 rounded-2xl border border-red-500/20 bg-red-950/20 flex items-center gap-3 text-red-400 text-xs">
            <ShieldAlert className="w-5 h-5 flex-shrink-0" />
            <span>Public API rate-limits detected. Displaying offline-safe local anime vault.</span>
          </div>
        </div>
      )}

      {/* 4. Sliding Anime Carousels */}
      
      {/* Trending Anime Carousel */}
      <div className="mt-24">
        {loadTrending ? (
          <div className="px-6 md:px-12">
            <SkeletonGrid count={5} />
          </div>
        ) : (
          <Carousel title="Trending Now" subtitle="The most searched and watched series of the season">
            {(trending || mockAnimeList).map((anime) => (
              <div key={anime.mal_id} className="w-[190px] sm:w-[220px] flex-shrink-0 snap-start">
                <AnimeCard anime={anime} />
              </div>
            ))}
          </Carousel>
        )}
      </div>

      {/* Popular Anime Carousel */}
      <div className="mt-20">
        {loadPopular ? (
          <div className="px-6 md:px-12">
            <SkeletonGrid count={5} />
          </div>
        ) : (
          <Carousel title="All-Time Favorites" subtitle="Beloved classics and fan-favorite masterpieces">
            {(popular || mockAnimeList.slice(0, 5)).map((anime) => (
              <div key={anime.mal_id} className="w-[190px] sm:w-[220px] flex-shrink-0 snap-start">
                <AnimeCard anime={anime} />
              </div>
            ))}
          </Carousel>
        )}
      </div>

      {/* Top Rated Carousel */}
      <div className="mt-20">
        {loadTopRated ? (
          <div className="px-6 md:px-12">
            <SkeletonGrid count={5} />
          </div>
        ) : (
          <Carousel title="Highest Rated" subtitle="Critically acclaimed shows and legendary storytelling">
            {(topRated || [mockAnimeList[5], mockAnimeList[4], mockAnimeList[1]]).map((anime) => (
              <div key={anime.mal_id} className="w-[190px] sm:w-[220px] flex-shrink-0 snap-start">
                <AnimeCard anime={anime} />
              </div>
            ))}
          </Carousel>
        )}
      </div>

      {/* Recent Released Carousel */}
      <div className="mt-20">
        {loadRecent ? (
          <div className="px-6 md:px-12">
            <SkeletonGrid count={5} />
          </div>
        ) : (
          <Carousel title="Recently Released" subtitle="Fresh episodes airing this season">
            {(recent || mockAnimeList).map((anime) => (
              <div key={anime.mal_id} className="w-[190px] sm:w-[220px] flex-shrink-0 snap-start">
                <AnimeCard anime={anime} />
              </div>
            ))}
          </Carousel>
        )}
      </div>
    </div>
  );
}
