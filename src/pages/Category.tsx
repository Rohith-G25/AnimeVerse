import { useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { api } from '../services/api';
import AnimeCard from '../components/AnimeCard';
import SkeletonGrid from '../components/SkeletonGrid';

const GENRE_MAP: Record<string, number> = {
  'Action': 1, 'Adventure': 2, 'Comedy': 4, 'Romance': 22, 'Fantasy': 10,
  'Horror': 14, 'Sci-Fi': 24, 'Isekai': 62, 'Shounen': 27, 'Shoujo': 25,
  'Sports': 30, 'Mystery': 7, 'Drama': 8, 'Slice of Life': 36,
  'Thriller': 41, 'Supernatural': 37, 'Historical': 13, 'Psychological': 40
};

// Descriptions for category titles to create a premium cinematic vibe
const CATEGORY_INTRO: Record<string, string> = {
  'Action': 'Adrenaline, battles, and legendary journeys of power and martial arts.',
  'Adventure': 'Grand travels across unknown lands, treasure hunts, and epic expeditions.',
  'Comedy': 'Heartwarming laughter, hilarious mishaps, and playful comedic chemistry.',
  'Romance': 'Gentle bonds, emotional heartstrings, and stories of beautiful love.',
  'Fantasy': 'Magical kingdoms, mythical beasts, and universes beyond ordinary imagination.',
  'Horror': 'Terrifying shadows, dark curses, and psychological fear that creeps in the night.',
  'Sci-Fi': 'Futuristic technologies, deep space expeditions, and advanced cyber networks.',
  'Isekai': 'Transported into parallel realities, gaming domains, and magical new lives.',
  'Shounen': 'Fiery determinations, rival friendships, and spectacular training trials.',
  'Shoujo': 'Delicate emotions, high school friendships, and romantic self-discovery.',
  'Sports': 'Sweat, teamwork, and burning passions of athletes pushing past their limits.',
  'Mystery': 'Puzzling riddles, detective deductions, and dark secrets waiting to be uncovered.',
  'Drama': 'Intense emotional relations, struggles, and deep, character-driven narratives.',
  'Slice of Life': 'Simple daily happiness, school memories, and peaceful organic living.',
  'Thriller': 'High-stakes plots, intense tension, and mind-bending countdowns.',
  'Supernatural': 'Ghosts, spirits, exorcisms, and anomalies that defy physical science.',
  'Historical': 'Feudal battlegrounds, historical dynasties, and timelines of ancient legends.',
  'Psychological': 'Mind games, manipulation, cognitive illusions, and deep intellectual fights.'
};

const YEARS = Array.from({ length: 28 }, (_, i) => 2026 - i); // 2026 to 1999

export default function Category() {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [searchParams] = useSearchParams();
  const genreIdParam = searchParams.get('id');

  const [page, setPage] = useState(1);
  const [minScore, setMinScore] = useState<number>(0);
  const [selectedYear, setSelectedYear] = useState<number | undefined>(undefined);
  const [orderBy, setOrderBy] = useState<string>('popularity');
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const activeCategory = categoryName || 'Action';
  const genreId = Number(genreIdParam) || GENRE_MAP[activeCategory] || 1;

  const filterParams = {
    genres: [genreId],
    score: minScore > 0 ? minScore : undefined,
    year: selectedYear,
    orderBy,
    sort: (orderBy === 'score' ? 'desc' as const : 'asc' as const)
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ['categoryAnime', genreId, page, minScore, selectedYear, orderBy],
    queryFn: () => api.searchAnime('', filterParams, page),
    staleTime: 1000 * 60 * 5,
  });

  const categoryDesc = CATEGORY_INTRO[activeCategory] || 'Discover anime matching this theme.';

  return (
    <div className="w-full min-h-screen bg-dark-950 px-6 md:px-12 py-10 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Back Button */}
      <Link
        to="/"
        className="text-xs font-bold text-neutral-400 hover:text-anime-primary flex items-center gap-1.5 transition-colors self-start mb-2"
      >
        <ChevronLeft className="w-4 h-4" /> Back to Home
      </Link>

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-anime-primary text-glow">
            Genre Category
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white mt-2 leading-none uppercase tracking-tight">
            {activeCategory}
          </h1>
          <p className="text-sm text-neutral-400 mt-3 max-w-2xl">
            {categoryDesc}
          </p>
        </div>

        {/* Sorting and Filter controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsFiltersOpen(!isFiltersOpen)}
            className="px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-neutral-300 flex items-center gap-2 hover:bg-white/10 hover:border-anime-primary transition-all duration-300"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filter Genre
          </button>
          
          <select
            value={orderBy}
            onChange={(e) => {
              setOrderBy(e.target.value);
              setPage(1);
            }}
            className="bg-dark-900 border border-white/10 text-neutral-300 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-anime-primary"
          >
            <option value="popularity">Popularity</option>
            <option value="score">Rating (Score)</option>
          </select>
        </div>
      </div>

      {/* Sub filters */}
      {isFiltersOpen && (
        <div className="w-full rounded-2xl glass-card border border-white/10 p-5 grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-in mb-4">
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
      )}

      {/* Grid Display */}
      {isLoading ? (
        <SkeletonGrid count={10} />
      ) : isError ? (
        <div className="py-20 text-center flex flex-col items-center justify-center text-neutral-500 text-xs">
          Failed to retrieve category items. Displaying cached vault where available.
        </div>
      ) : !data || data.data.length === 0 ? (
        <div className="py-20 text-center text-neutral-500 text-xs">
          No matches found for this filter combination.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          {data.data.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      )}

      {/* Pagination */}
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
