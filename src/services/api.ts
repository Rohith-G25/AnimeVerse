import type { Anime, Character, Recommendation } from '../types';
import { mockAnimeList, mockCharacters, mockRecommendations } from '../data/mockData';

const BASE_URL = 'https://api.jikan.moe/v4';

// Helper to stagger API requests to avoid Jikan 429 rate limit
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function fetchWithRetry(url: string, retries = 2, delayMs = 1000): Promise<any> {
  try {
    const response = await fetch(url);
    if (response.status === 429) {
      if (retries > 0) {
        await delay(delayMs);
        return fetchWithRetry(url, retries - 1, delayMs * 1.5);
      }
      throw new Error('Jikan API rate limit (429) reached');
    }
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn(`Fetch to ${url} failed. Error:`, error);
    throw error;
  }
}

export const api = {
  getTrendingAnime: async (): Promise<Anime[]> => {
    try {
      const res = await fetchWithRetry(`${BASE_URL}/top/anime?filter=bypopularity&limit=10`);
      return res.data;
    } catch {
      // Fallback
      return mockAnimeList.slice(0, 5);
    }
  },

  getPopularAnime: async (): Promise<Anime[]> => {
    try {
      const res = await fetchWithRetry(`${BASE_URL}/top/anime?filter=favorite&limit=10`);
      return res.data;
    } catch {
      return [...mockAnimeList].reverse().slice(0, 5);
    }
  },

  getRecentAnime: async (): Promise<Anime[]> => {
    try {
      const res = await fetchWithRetry(`${BASE_URL}/seasons/now?limit=10`);
      return res.data;
    } catch {
      return mockAnimeList;
    }
  },

  getTopRatedAnime: async (): Promise<Anime[]> => {
    try {
      const res = await fetchWithRetry(`${BASE_URL}/top/anime?limit=10`);
      return res.data;
    } catch {
      return [mockAnimeList[5], mockAnimeList[4], mockAnimeList[1]];
    }
  },

  getAnimeById: async (id: number): Promise<Anime> => {
    try {
      const res = await fetchWithRetry(`${BASE_URL}/anime/${id}/full`);
      return res.data;
    } catch (err) {
      const local = mockAnimeList.find(a => a.mal_id === id);
      if (local) return local;
      throw err;
    }
  },

  getAnimeCharacters: async (id: number): Promise<Character[]> => {
    try {
      const res = await fetchWithRetry(`${BASE_URL}/anime/${id}/characters`);
      return res.data.slice(0, 12); // Limit to 12 main/supporting characters
    } catch {
      return mockCharacters[id] || [];
    }
  },

  getAnimeRecommendations: async (id: number): Promise<Recommendation[]> => {
    try {
      const res = await fetchWithRetry(`${BASE_URL}/anime/${id}/recommendations`);
      return res.data.slice(0, 8); // Limit to top 8 recommendations
    } catch {
      return mockRecommendations[id] || [];
    }
  },

  searchAnime: async (
    query: string,
    filters: {
      genres?: number[];
      score?: number;
      year?: number;
      orderBy?: string;
      sort?: 'asc' | 'desc';
    } = {},
    page = 1
  ): Promise<{ data: Anime[]; pagination: { last_visible_page: number; has_next_page: boolean } }> => {
    try {
      let url = `${BASE_URL}/anime?page=${page}&limit=20`;
      
      if (query.trim()) {
        url += `&q=${encodeURIComponent(query)}`;
      }
      
      if (filters.genres && filters.genres.length > 0) {
        url += `&genres=${filters.genres.join(',')}`;
      }
      
      if (filters.score) {
        url += `&min_score=${filters.score}`;
      }
      
      if (filters.year) {
        url += `&start_date=${filters.year}-01-01`;
      }
      
      if (filters.orderBy) {
        url += `&order_by=${filters.orderBy}`;
        url += `&sort=${filters.sort || 'desc'}`;
      } else {
        url += `&order_by=popularity&sort=asc`;
      }

      const res = await fetchWithRetry(url);
      return {
        data: res.data,
        pagination: res.pagination
      };
    } catch {
      // Mock local filtering search
      let filtered = [...mockAnimeList];
      
      if (query.trim()) {
        const q = query.toLowerCase();
        filtered = filtered.filter(
          a =>
            a.title.toLowerCase().includes(q) ||
            (a.title_english && a.title_english.toLowerCase().includes(q)) ||
            (a.title_japanese && a.title_japanese.toLowerCase().includes(q))
        );
      }
      
      if (filters.genres && filters.genres.length > 0) {
        filtered = filtered.filter(a =>
          filters.genres!.every(gid => a.genres.some(g => g.mal_id === gid))
        );
      }
      
      if (filters.score) {
        filtered = filtered.filter(a => a.score !== null && a.score >= filters.score!);
      }
      
      if (filters.year) {
        filtered = filtered.filter(a => a.year !== null && a.year === filters.year!);
      }

      if (filters.orderBy) {
        if (filters.orderBy === 'score') {
          filtered.sort((a, b) => (b.score || 0) - (a.score || 0));
        } else if (filters.orderBy === 'popularity') {
          filtered.sort((a, b) => (a.popularity || 9999) - (b.popularity || 9999));
        }
      }

      return {
        data: filtered,
        pagination: {
          last_visible_page: 1,
          has_next_page: false
        }
      };
    }
  },

  getRandomAnime: async (): Promise<Anime> => {
    try {
      const res = await fetchWithRetry(`${BASE_URL}/random/anime`);
      return res.data;
    } catch {
      // Pick a random anime from local list
      const idx = Math.floor(Math.random() * mockAnimeList.length);
      return mockAnimeList[idx];
    }
  }
};
