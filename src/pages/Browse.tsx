import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Filter, SlidersHorizontal, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { api } from '../services/api';
import { ANIME_CATEGORIES } from '../data/mockData';
import AnimeCard from '../components/AnimeCard';
import SkeletonGrid from '../components/SkeletonGrid';

const GENRE_MAP: Record<string, number> = {
  'Action': 1, 'Adventure': 2, 'Comedy': 4, 'Romance': 22, 'Fantasy': 10,
  'Horror': 14, 'Sci-Fi': 24, 'Isekai': 62, 'Shounen': 27, 'Shoujo': 25,
  'Sports': 30, 'Mystery': 7, 'Drama': 8, 'Slice of Life': 36,
  'Thriller': 41, 'Supernatural': 37, 'Historical': 13, 'Psychological': 40
};

const YEARS = Array.from({ length: 28 }, (_, i) => 2026 - i); // 2026 down to 1999

export default function Browse() {
  const [page, setPage] = useState(1);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);
  const [minScore, setMinScore] = useState<number>(0);
  const [selectedYear, setSelectedYear] = useState<number | undefined>(undefined);
  const [orderBy, setOrderBy] = useState<string>('popularity');
  const [sort, setSort] = useState<'asc' | 'desc'>('asc');

  const filterParams = {
    genres: selectedGenres,
    score: minScore > 0 ? minScore : undefined,
    year: selectedYear,
    orderBy,
    sort
  };

  // React Query Fetch
  const { data, isLoading, isError } = useQuery({
    queryKey: ['browseAnime', page, selectedGenres, minScore, selectedYear, orderBy, sort],
    queryFn: () => api.searchAnime('', filterParams, page),
    staleTime: 1000 * 60 * 5, // Cache browse lists for 5 mins
  });

  const toggleGenre = (genreId: number) => {
    setSelectedGenres(prev =>
      prev.includes(genreId) ? prev.filter(id => id !== genreId) : [...prev, genreId]
    );
    setPage(1); // Reset to page 1 on filter change
  };

  const handleClearFilters = () => {
    setSelectedGenres([]);
    setMinScore(0);
    setSelectedYear(undefined);
    setOrderBy('popularity');
    setSort('asc');
    setPage(1);
  };

  const handleOrderChange = (val: string) => {
    setOrderBy(val);
    if (val === 'score') {
      setSort('desc');
    } else {
      setSort('asc');
    }
    setPage(1);
  };

  return (
    <div className="w-full min-h-screen bg-dark-950 px-6 md:px-12 py-10 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-7 bg-gradient-to-b from-anime-primary to-anime-secondary rounded-full" />
            Explore Catalogue
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Browse through thousands of anime shows, movies, and specials
          </p>
        </div>

        {/* Filter Toggle Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsFilterDrawerOpen(!isFilterDrawerOpen)}
            className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-neutral-300 flex items-center gap-2 hover:bg-white/10 hover:border-anime-primary transition-all duration-300"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
            { (selectedGenres.length > 0 || minScore > 0 || selectedYear) && (
              <span className="w-2.5 h-2.5 rounded-full bg-anime-primary animate-pulse" />
            )}
          </button>
          
          <button
            onClick={handleClearFilters}
            className="text-xs font-bold text-neutral-500 hover:text-red-400 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Advanced Filters Panel Grid */}
      {isFilterDrawerOpen && (
        <div className="w-full rounded-2xl glass-card border border-white/10 p-6 flex flex-col gap-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Filter className="w-4 h-4 text-anime-primary" /> Filter Matrix
            </h3>
            <button
              onClick={() => setIsFilterDrawerOpen(false)}
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {/* Sort Order */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-neutral-400">Sort By</span>
              <select
                value={orderBy}
                onChange={(e) => handleOrderChange(e.target.value)}
                className="w-full bg-dark-900 border border-white/10 text-neutral-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-anime-primary"
              >
                <option value="popularity">Popularity</option>
                <option value="score">Rating (Score)</option>
                <option value="title">Title A-Z</option>
              </select>
            </div>

            {/* Min Score Rating */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-neutral-400">Minimum Rating: {minScore || 'Any'}</span>
              <input
                type="range"
                min="0"
                max="9"
                step="1"
                value={minScore}
                onChange={(e) => {
                  setMinScore(Number(e.target.value));
                  setPage(1);
                }}
                className="w-full accent-anime-primary cursor-pointer mt-2"
              />
            </div>

            {/* Aired Year */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-neutral-400">Release Year</span>
              <select
                value={selectedYear || ''}
                onChange={(e) => {
                  setSelectedYear(e.target.value ? Number(e.target.value) : undefined);
                  setPage(1);
                }}
                className="w-full bg-dark-900 border border-white/10 text-neutral-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-anime-primary"
              >
                <option value="">Any Year</option>
                {YEARS.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Genre Badges selection */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold text-neutral-400">Include Genres</span>
            <div className="flex flex-wrap gap-2">
              {ANIME_CATEGORIES.map(gname => {
                const gid = GENRE_MAP[gname];
                const active = selectedGenres.includes(gid);
                return (
                  <button
                    key={gname}
                    onClick={() => toggleGenre(gid)}
                    className={`px-3 py-1.5 rounded-full border text-[10px] font-bold tracking-wide uppercase transition-all duration-300 ${
                      active
                        ? 'bg-anime-primary border-anime-primary text-dark-950 shadow-[0_0_10px_var(--anime-glow)]'
                        : 'bg-dark-900 border-white/10 text-neutral-400 hover:border-neutral-700 hover:text-white'
                    }`}
                  >
                    {gname}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Grid display */}
      {isLoading ? (
        <SkeletonGrid count={10} />
      ) : isError ? (
        <div className="py-20 text-center flex flex-col items-center justify-center gap-4">
          <span className="text-red-500 font-extrabold text-sm">Failed to connect to MAL servers.</span>
          <p className="text-neutral-500 text-xs">Please check your internet connection or reset filters to check offline cached shows.</p>
        </div>
      ) : !data || data.data.length === 0 ? (
        <div className="py-20 text-center text-neutral-500 text-xs flex flex-col items-center justify-center">
          No matches found. Try widening your criteria.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          {data.data.map(anime => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      )}

      {/* 5. Pagination Buttons */}
      {data && data.data.length > 0 && (
        <div className="flex items-center justify-center gap-6 mt-12 border-t border-white/5 pt-8">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-anime-primary hover:text-anime-primary text-neutral-400 disabled:opacity-30 disabled:pointer-events-none transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <span className="text-xs font-bold text-neutral-300">
            Page <span className="text-anime-primary">{page}</span>
          </span>

          <button
            onClick={() => setPage(p => p + 1)}
            disabled={data.pagination && !data.pagination.has_next_page}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-anime-primary hover:text-anime-primary text-neutral-400 disabled:opacity-30 disabled:pointer-events-none transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
