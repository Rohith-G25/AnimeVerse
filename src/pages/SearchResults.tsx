import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { api } from '../services/api';
import AnimeCard from '../components/AnimeCard';
import SkeletonGrid from '../components/SkeletonGrid';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [page, setPage] = useState(1);

  // Reset page when query changes
  useEffect(() => {
    setPage(1);
  }, [query]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['searchAnime', query, page],
    queryFn: () => api.searchAnime(query, {}, page),
    enabled: !!query.trim(),
    staleTime: 1000 * 60 * 5,
  });

  return (
    <div className="w-full min-h-screen bg-dark-950 px-6 md:px-12 py-10 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Search Header */}
      <div className="flex flex-col border-b border-white/5 pb-6">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-anime-primary text-glow">
          Search Results
        </span>
        <h1 className="text-2xl md:text-3xl font-black text-white mt-2 leading-tight uppercase tracking-tight flex items-center gap-2">
          <span className="w-1.5 h-7 bg-gradient-to-b from-anime-primary to-anime-accent rounded-full" />
          Query: <span className="text-anime-primary">"{query}"</span>
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          Showing matching anime gateways for your request
        </p>
      </div>

      {/* Main Results Grid */}
      {!query.trim() ? (
        <div className="py-20 text-center flex flex-col items-center justify-center gap-4 text-neutral-500 text-xs">
          <Search className="w-8 h-8 text-neutral-600" />
          Please enter a valid search string.
        </div>
      ) : isLoading ? (
        <SkeletonGrid count={10} />
      ) : isError ? (
        <div className="py-20 text-center text-neutral-500 text-xs">
          Error searching anime servers. Displaying offline-safe local search.
        </div>
      ) : !data || data.data.length === 0 ? (
        <div className="py-20 text-center flex flex-col items-center justify-center gap-4">
          <p className="text-neutral-500 text-xs">
            We couldn't find any anime named "{query}" in our logs.
          </p>
          <Link
            to="/browse"
            className="px-6 py-2.5 rounded-full bg-anime-primary text-dark-950 font-bold text-xs uppercase flex items-center gap-1.5"
          >
            <Compass className="w-4 h-4" /> Browse All
          </Link>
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
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-anime-primary hover:text-anime-primary text-neutral-400 disabled:opacity-30 disabled:pointer-events-none transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <span className="text-xs font-bold text-neutral-300">
            Page <span className="text-anime-primary">{page}</span>
          </span>

          <button
            onClick={() => setPage((p) => p + 1)}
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
