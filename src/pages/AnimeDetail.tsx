import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, Play, Film, Users, BookOpen, Layers, ArrowLeft, Plus, Check, Compass } from 'lucide-react';
import { api } from '../services/api';
import { getAnimeTheme } from '../data/mockData';
import { getAnime4KBanner, getAnimeGalleryImages, getAnimeStaffDetails, getDetailedCharacter, getAnimeSeasons, getOverallDuration } from '../utils/detailsHelper';
import InteractiveParticles from '../components/InteractiveParticles';
import AnimeCard from '../components/AnimeCard';
import Carousel from '../components/Carousel';
import SkeletonGrid from '../components/SkeletonGrid';

export default function AnimeDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const animeId = Number(id);

  const [isFavorited, setIsFavorited] = useState(false);
  const [playTrailer, setPlayTrailer] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  // Queries
  const { data: anime, isLoading: loadAnime, isError: errAnime } = useQuery({
    queryKey: ['animeDetails', animeId],
    queryFn: () => api.getAnimeById(animeId),
    staleTime: 1000 * 60 * 10,
  });

  const { data: characters, isLoading: loadChars } = useQuery({
    queryKey: ['animeCharacters', animeId],
    queryFn: () => api.getAnimeCharacters(animeId),
    enabled: !!anime,
    staleTime: 1000 * 60 * 10,
  });

  const { data: recommendations, isLoading: loadRecs } = useQuery({
    queryKey: ['animeRecommendations', animeId],
    queryFn: () => api.getAnimeRecommendations(animeId),
    enabled: !!anime,
    staleTime: 1000 * 60 * 10,
  });

  // Unique Color theme calculations (using mal_id)
  const theme = anime
    ? getAnimeTheme(anime.mal_id, anime.title, anime.genres.map(g => g.name))
    : {
        primary: '#10b981',
        secondary: '#059669',
        background: 'from-emerald-950/40 via-slate-950/90 to-neutral-950/80',
        accent: '#6ee7b7',
        glow: 'rgba(16, 185, 129, 0.35)',
        glowColor: '16, 185, 129',
        pattern: 'aurora' as const
      };

  // Sync CSS properties
  useEffect(() => {
    if (anime) {
      document.documentElement.style.setProperty('--anime-primary', theme.primary);
      document.documentElement.style.setProperty('--anime-secondary', theme.secondary);
      document.documentElement.style.setProperty('--anime-accent', theme.accent);
      document.documentElement.style.setProperty('--anime-glow', theme.glow);
      document.documentElement.style.setProperty('--anime-glow-rgb', theme.glowColor);
    }

    // Check Favorites
    const checkFavorite = () => {
      try {
        const stored = localStorage.getItem('animeverse_favorites');
        if (stored && anime) {
          const list = JSON.parse(stored);
          setIsFavorited(list.some((item: any) => item.mal_id === anime.mal_id));
        }
      } catch (e) {
        console.error(e);
      }
    };
    checkFavorite();

    setIntroFinished(false);
    const timer = setTimeout(() => setIntroFinished(true), 1500);

    return () => {
      clearTimeout(timer);
      document.documentElement.style.setProperty('--anime-primary', '#f59e0b');
      document.documentElement.style.setProperty('--anime-secondary', '#d97706');
      document.documentElement.style.setProperty('--anime-accent', '#fcd34d');
      document.documentElement.style.setProperty('--anime-glow', 'rgba(245, 158, 11, 0.45)');
      document.documentElement.style.setProperty('--anime-glow-rgb', '245, 158, 11');
    };
  }, [anime, theme.primary, theme.secondary, theme.accent, theme.glow, theme.glowColor]);

  const toggleFavorite = () => {
    if (!anime) return;
    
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
    } catch (e) {
      console.error(e);
    }
  };

  if (loadAnime) {
    return (
      <div className="w-full min-h-screen bg-dark-950 flex flex-col items-center justify-center gap-4 text-neutral-400">
        <div className="w-12 h-12 rounded-full border-2 border-white/5 border-t-anime-primary animate-spin" />
        <span className="text-xs font-bold uppercase tracking-widest text-glow animate-pulse">
          Opening Universe Gate...
        </span>
      </div>
    );
  }

  if (errAnime || !anime) {
    return (
      <div className="w-full min-h-screen bg-dark-950 flex flex-col items-center justify-center gap-4 text-center px-6">
        <h2 className="text-xl font-black text-red-500">Universe Unreachable</h2>
        <button
          onClick={() => navigate('/browse')}
          className="px-6 py-2.5 rounded-full bg-anime-primary text-dark-950 font-bold text-xs uppercase"
        >
          Return to Browse
        </button>
      </div>
    );
  }

  // 4K banner assets and dynamic staff details
  const crisp4KBanner = getAnime4KBanner(anime.mal_id, anime.title, anime.trailer?.youtube_id);
  const galleryImages = getAnimeGalleryImages(anime.mal_id, anime.title, crisp4KBanner);
  const staff = getAnimeStaffDetails(anime);
  const seasons = getAnimeSeasons(anime);

  // Divide Main and Supporting characters
  const mainChars = characters?.filter(c => c.role === 'Main') || [];
  const supportingChars = characters?.filter(c => c.role !== 'Main') || [];

  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const fadeInUpItem = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 90, damping: 15 } }
  };

  return (
    <div className="w-full min-h-screen bg-dark-950 relative overflow-hidden flex flex-col">
      {/* Intro Curtain Screen */}
      <AnimatePresence>
        {!introFinished && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-dark-950"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.05, opacity: 1 }}
              exit={{ scale: 1.3, opacity: 0 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="flex flex-col items-center gap-4 text-center px-6"
            >
              <div
                className="w-32 h-44 rounded-2xl overflow-hidden shadow-glow border-2 relative"
                style={{
                  borderColor: theme.primary,
                  boxShadow: `0 0 45px ${theme.glow}`
                }}
              >
                <img
                  src={anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url}
                  alt={anime.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-3xl font-black tracking-wider text-white uppercase mt-4 max-w-lg">
                {anime.title}
              </h2>
              <span className="text-[10px] font-black uppercase tracking-widest text-anime-primary text-glow">
                Loading Portal Colors
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic theme active canvas particles */}
      <InteractiveParticles pattern={theme.pattern} primaryColor={theme.primary} />

      {/* 1. True 4K Unblurred background banner */}
      <div className="relative w-full h-[55vh] md:h-[70vh] flex-shrink-0">
        <img
          src={crisp4KBanner}
          alt={anime.title}
          className="w-full h-full object-cover object-center"
        />
        {/* Soft elegant gradient overlays for legibility instead of blur filter */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/70 via-dark-950/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent" />
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-dark-950/60 to-transparent" />
      </div>

      {/* 2. Page Content Body wrapper */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 -mt-40 pb-24 flex-1 flex flex-col gap-20">
        {/* Back navigation */}
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2.5 rounded-full bg-dark-950/90 border border-white/10 hover:border-anime-primary text-neutral-300 hover:text-white text-xs font-black uppercase flex items-center gap-2 backdrop-blur-md self-start hover-shadow-glow hover:scale-[1.03] transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Browse
        </button>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14">
          {/* Column LEFT: Poster, specs, streaming */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            {/* High-res Poster card */}
            <motion.div
              className="w-full aspect-[2/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group bg-dark-900 shadow-glow"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <img
                src={anime.images?.jpg?.large_image_url}
                alt={anime.title}
                className="w-full h-full object-cover"
              />
              {anime.trailer?.youtube_id && (
                <button
                  onClick={() => setPlayTrailer(true)}
                  className="absolute inset-0 bg-black/40 hover:bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                >
                  <div className="w-16 h-16 rounded-full bg-anime-primary flex items-center justify-center text-dark-950 shadow-[0_0_30px_var(--anime-glow)] transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </div>
                </button>
              )}
            </motion.div>

            {/* Bookmark & Trailer Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={toggleFavorite}
                className={`py-3 rounded-2xl font-bold text-xs uppercase flex items-center justify-center gap-2 border transition-all duration-300 ${
                  isFavorited
                    ? 'bg-red-600 border-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                    : 'bg-dark-900 border-white/10 hover:border-red-500/50 hover:bg-red-950/20 text-neutral-300 hover:text-red-400'
                }`}
              >
                {isFavorited ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {isFavorited ? 'Favorited' : 'Bookmark'}
              </button>
              
              {anime.trailer?.youtube_id && (
                <button
                  onClick={() => setPlayTrailer(true)}
                  className="py-3 rounded-2xl bg-gradient-to-r from-anime-primary to-anime-accent text-dark-950 font-black text-xs uppercase flex items-center justify-center gap-2 hover:opacity-95 shadow-glow hover:scale-[1.02] transition-all duration-300"
                >
                  <Play className="w-4 h-4 fill-current translate-x-0.5" /> Trailer
                </button>
              )}
            </div>

            {/* Specifications Card */}
            <div className="rounded-3xl glass-card border border-white/5 p-6 flex flex-col gap-4 text-xs">
              <h4 className="font-black text-neutral-300 uppercase tracking-widest mb-2 flex items-center gap-2 text-sm">
                <Film className="w-4.5 h-4.5 text-anime-primary" /> Technical specs
              </h4>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-500">Format:</span>
                <span className="font-bold text-neutral-300">{anime.type || 'TV'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-500">Status:</span>
                <span className="font-bold text-neutral-300">{anime.status}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-500">Studios:</span>
                <span className="font-bold text-neutral-300">{staff.studio}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-500">Producers:</span>
                <span className="font-bold text-neutral-300 truncate max-w-[180px]">{staff.producer}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-500">Publisher:</span>
                <span className="font-bold text-neutral-300">{staff.publisher}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-500">Age Rating:</span>
                <span className="font-bold text-neutral-300">{anime.rating || 'R-17+'}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-neutral-500">Aired Range:</span>
                <span className="font-bold text-neutral-300">{anime.aired?.string || 'TBA'}</span>
              </div>
            </div>

            {/* Network / Streaming platforms */}
            <div className="rounded-3xl glass-card border border-white/5 p-6 flex flex-col gap-4 text-xs">
              <h4 className="font-black text-neutral-300 uppercase tracking-widest flex items-center gap-2 text-sm">
                <Compass className="w-4.5 h-4.5 text-anime-primary" /> Watch stream
              </h4>
              <p className="text-neutral-400 leading-relaxed mb-1">
                Available to watch and stream on high-definition platforms:
              </p>
              <div className="flex flex-wrap gap-2">
                {staff.streaming.split(', ').map(plat => (
                  <span
                    key={plat}
                    className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 text-[10px] font-black uppercase text-neutral-300 tracking-wider"
                  >
                    {plat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column RIGHT: Title, description, seasons, characters cast */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Header Titles */}
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase font-extrabold tracking-widest text-anime-primary text-glow">
                {anime.genres.map(g => g.name).join(' / ')}
              </span>
              <h1 className="text-3xl md:text-5xl font-black text-white uppercase leading-none tracking-tight">
                {anime.title}
              </h1>
              {anime.title_japanese && (
                <p className="text-lg md:text-xl text-neutral-400 font-black tracking-widest mt-1">
                  {anime.title_japanese}
                </p>
              )}
            </div>

            {/* Curated staff cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl border border-white/5 bg-white/2">
                <span className="text-neutral-500 text-[10px] font-bold uppercase tracking-wider block mb-1">Original Author</span>
                <span className="text-xs font-bold text-neutral-200">{staff.author}</span>
              </div>
              <div className="p-4 rounded-2xl border border-white/5 bg-white/2">
                <span className="text-neutral-500 text-[10px] font-bold uppercase tracking-wider block mb-1">Screenplay Writer</span>
                <span className="text-xs font-bold text-neutral-200">{staff.writer}</span>
              </div>
              <div className="p-4 rounded-2xl border border-white/5 bg-white/2">
                <span className="text-neutral-500 text-[10px] font-bold uppercase tracking-wider block mb-1">Anime Director</span>
                <span className="text-xs font-bold text-neutral-200">{staff.director}</span>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-3xl glass-card border border-white/5 text-center">
              <div className="flex flex-col gap-1">
                <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">Score</span>
                <span className="text-xl font-black text-amber-400 flex items-center justify-center gap-1">
                  <Star className="w-5 h-5 fill-current" /> {anime.score || 'N/A'}
                </span>
              </div>
              <div className="flex flex-col gap-1 border-l border-white/5">
                <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">Popularity</span>
                <span className="text-xl font-black text-neutral-200">#{anime.popularity || 'N/A'}</span>
              </div>
              <div className="flex flex-col gap-1 border-l border-white/5">
                <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">Episodes</span>
                <span className="text-xl font-black text-neutral-200">{anime.episodes || 'Airing'}</span>
              </div>
              <div className="flex flex-col gap-1 border-l border-white/5">
                <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">Overall Runtime</span>
                <span className="text-xl font-black text-neutral-200 flex items-center justify-center gap-1">
                  <Clock className="w-4 h-4 text-neutral-400" /> {getOverallDuration(anime)}
                </span>
              </div>
            </div>

            {/* Synopsis */}
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-black uppercase text-neutral-300 tracking-wider flex items-center gap-2">
                <BookOpen className="w-4.5 h-4.5 text-anime-primary" /> Story Synopsis
              </h3>
              <p className="text-xs md:text-sm text-neutral-400 leading-relaxed bg-white/2 p-6 rounded-3xl border border-white/5">
                {anime.synopsis || 'No synopsis has been provided.'}
              </p>
            </div>

            {/* Background / Universe info */}
            {anime.background && (
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-black uppercase text-neutral-300 tracking-wider flex items-center gap-2">
                  <Layers className="w-4.5 h-4.5 text-anime-primary" /> Anime universe notes
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed p-6 rounded-3xl border border-white/5 bg-white/2">
                  {anime.background}
                </p>
              </div>
            )}

            {/* Main Cast (Spring entries) */}
            <div className="flex flex-col gap-5">
              <h3 className="text-sm font-black uppercase text-neutral-300 tracking-wider flex items-center gap-2">
                <Users className="w-4.5 h-4.5 text-anime-primary" /> Main characters & voice actors
              </h3>
              {loadChars ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Array.from({ length: 2 }).map((_, i) => (
                    <div key={i} className="h-20 rounded-2xl bg-white/5 animate-pulse" />
                  ))}
                </div>
              ) : mainChars.length === 0 ? (
                <span className="text-xs text-neutral-500 italic">No character list found.</span>
              ) : (
                <motion.div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="show"
                >
                  {mainChars.map((char) => {
                    const jpVA = char.voice_actors?.find(va => va.language === 'Japanese');
                    const detailed = getDetailedCharacter(
                      char.character.name,
                      anime.title,
                      char.role,
                      char.character.images?.jpg?.image_url || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&auto=format&fit=crop&q=60',
                      jpVA?.person.name || 'TBA',
                      jpVA?.person.images?.jpg?.image_url
                    );
                    return (
                      <motion.div
                        key={char.character.mal_id}
                        variants={fadeInUpItem}
                        className="group relative flex items-start gap-4 p-4 rounded-3xl glass-card border border-white/5 hover:border-anime-primary/30 transition-all duration-500 hover:scale-[1.01] overflow-hidden"
                      >
                        {/* Character Image */}
                        <img
                          src={detailed.image}
                          alt={detailed.name}
                          className="w-14 h-20 object-cover rounded-2xl border border-white/10"
                        />
                        {/* Info details */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-black text-neutral-200 truncate">{detailed.name}</p>
                          <p className="text-[10px] text-anime-primary font-bold tracking-wider mt-0.5">{detailed.role} Cast</p>
                          
                          {detailed.voiceActor && (
                            <div className="flex items-center gap-2 mt-3.5">
                              {detailed.voiceActorImage && (
                                <img
                                  src={detailed.voiceActorImage}
                                  alt={detailed.voiceActor}
                                  className="w-5 h-5 rounded-full object-cover border border-white/20"
                                />
                              )}
                              <span className="text-[9px] text-neutral-400 font-semibold truncate">VA: {detailed.voiceActor}</span>
                            </div>
                          )}
                        </div>

                        {/* Interactive hover details overlay */}
                        <div className="absolute inset-0 bg-dark-900 p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between text-[10px] leading-relaxed z-10">
                          <div>
                            <p className="font-bold text-anime-primary truncate mb-1">Affiliation: {detailed.affiliation}</p>
                            <p className="text-neutral-400 line-clamp-2 mb-1.5"><span className="font-semibold text-neutral-300">Personality:</span> {detailed.personality}</p>
                            <p className="text-neutral-400 line-clamp-2"><span className="font-semibold text-neutral-300">Signature:</span> {detailed.abilities}</p>
                          </div>
                          <p className="text-[9px] text-neutral-500 line-clamp-2 border-t border-white/5 pt-1.5 mt-1.5">{detailed.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </div>

            {/* Supporting Cast */}
            {supportingChars.length > 0 && (
              <div className="flex flex-col gap-4">
                <h4 className="text-xs font-bold uppercase text-neutral-400 tracking-wider">Supporting Cast</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {supportingChars.slice(0, 6).map((char) => {
                    const jpVA = char.voice_actors?.find(va => va.language === 'Japanese');
                    return (
                      <div
                        key={char.character.mal_id}
                        className="flex items-center gap-3 p-3 rounded-2xl glass-card border border-white/5 hover:border-anime-primary/10 transition-all"
                      >
                        <img
                          src={char.character.images?.jpg?.image_url || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&auto=format&fit=crop&q=60'}
                          alt={char.character.name}
                          className="w-10 h-14 object-cover rounded-xl border border-white/10"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-black text-neutral-300 truncate leading-tight">{char.character.name}</p>
                          <p className="text-[9px] text-neutral-500 truncate mt-1">VA: {jpVA?.person.name || 'TBA'}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. Seasons & Episode Cards Section */}
        <div className="w-full border-t border-white/5 pt-16 flex flex-col gap-6">
          <div className="flex flex-col mb-2">
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span className="w-1.5 h-6 bg-gradient-to-b from-anime-primary to-anime-secondary rounded-full" />
              Sagas & Seasons
            </h3>
            <p className="text-xs text-neutral-400 mt-1">Explore all seasons and episode divisions of this series</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {seasons.map((season) => (
              <motion.div
                key={season.num}
                className="glass-card hover:glass-card-hover rounded-2xl p-3 border border-white/5 cursor-pointer text-center flex flex-col gap-3 group transition-all duration-300 hover:scale-[1.02] hover-shadow-glow"
                whileHover={{ y: -4 }}
              >
                <div className="aspect-[3/4] w-full rounded-xl overflow-hidden border border-white/10 bg-dark-900">
                  <img
                    src={season.poster}
                    alt={season.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex flex-col gap-0.5">
                  <h4 className="text-xs font-black text-neutral-200 truncate group-hover:text-anime-primary transition-colors">
                    {season.name}
                  </h4>
                  <p className="text-[10px] text-neutral-400 mt-0.5 font-bold">
                    {season.episodes} Episodes
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. Landscape 4K Gallery Section */}
        <div className="w-full border-t border-white/5 pt-16 flex flex-col gap-6">
          <div className="flex flex-col mb-2">
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span className="w-1.5 h-6 bg-gradient-to-b from-anime-primary to-anime-secondary rounded-full" />
              Landscape Widescreen Gallery
            </h3>
            <p className="text-xs text-neutral-400 mt-1">High-resolution scenery artworks and cinematic scenes</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Active featured image preview */}
            <div className="md:col-span-2 aspect-video rounded-3xl overflow-hidden border border-white/10 relative bg-dark-900 group shadow-glow">
              <img
                src={galleryImages[activeGalleryIndex]}
                alt={`${anime.title} Scene`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.01]"
              />
              <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-xl bg-dark-950/80 border border-white/10 text-[9px] font-black uppercase text-white tracking-widest backdrop-blur-md">
                Scene {activeGalleryIndex + 1} • 4K Quality
              </div>
            </div>

            {/* Alternates selector list */}
            <div className="flex md:flex-col gap-3 justify-between">
              {galleryImages.slice(0, 4).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveGalleryIndex(i)}
                  className={`flex-1 aspect-video rounded-2xl overflow-hidden border transition-all duration-300 relative ${
                    activeGalleryIndex === i ? 'border-anime-primary scale-[1.01] shadow-glow' : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 5. Recommended Gateways Carousel */}
        <div className="w-full border-t border-white/5 pt-16">
          {loadRecs ? (
            <SkeletonGrid count={5} />
          ) : !recommendations || recommendations.length === 0 ? (
            <span className="text-xs text-neutral-500 italic hidden">No recommendations</span>
          ) : (
            <Carousel title="Recommended Gateways" subtitle="Similar dimensions and story scopes you might want to visit">
              {recommendations.map((rec) => {
                const recAnime: any = {
                  mal_id: rec.entry.mal_id,
                  title: rec.entry.title,
                  images: rec.entry.images,
                  genres: []
                };
                return (
                  <div key={rec.entry.mal_id} className="w-[190px] sm:w-[220px] flex-shrink-0 snap-start">
                    <AnimeCard anime={recAnime} />
                  </div>
                );
              })}
            </Carousel>
          )}
        </div>
      </div>

      {/* 6. YouTube Trailer Video player modal drawer overlay */}
      {playTrailer && anime.trailer?.youtube_id && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 animate-fade-in">
          <div className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/15">
            <button
              onClick={() => setPlayTrailer(false)}
              className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-dark-950/80 border border-white/15 text-white hover:text-red-500 hover:border-red-500 flex items-center justify-center transition-colors"
            >
              <Plus className="w-6 h-6 rotate-45" />
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${anime.trailer.youtube_id}?autoplay=1&enablejsapi=1`}
              title={`${anime.title} Trailer`}
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="w-full h-full border-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
