export interface Genre {
  mal_id: number;
  name: string;
}

export interface Studio {
  mal_id: number;
  name: string;
}

export interface Producer {
  mal_id: number;
  name: string;
}

export interface Trailer {
  youtube_id: string | null;
  url: string | null;
  embed_url: string | null;
  images: {
    maximum_image_url: string | null;
  } | null;
}

export interface Anime {
  mal_id: number;
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  synopsis: string | null;
  background: string | null;
  images: {
    jpg: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
  };
  trailer: Trailer;
  approved: boolean;
  status: string;
  aired: {
    string: string;
    prop: {
      from: { day: number | null; month: number | null; year: number | null };
      to: { day: number | null; month: number | null; year: number | null };
    };
  };
  duration: string;
  rating: string | null;
  score: number | null;
  scored_by: number | null;
  rank: number | null;
  popularity: number | null;
  members: number;
  favorites: number;
  type: string;
  source: string;
  episodes: number | null;
  season: string | null;
  year: number | null;
  genres: Genre[];
  studios: Studio[];
  producers: Producer[];
}

export interface CharacterInfo {
  mal_id: number;
  name: string;
  images: {
    jpg: {
      image_url: string;
    };
  };
}

export interface VoiceActorInfo {
  person: {
    mal_id: number;
    name: string;
    images: {
      jpg: {
        image_url: string;
      };
    };
  };
  language: string;
}

export interface Character {
  character: CharacterInfo;
  role: string;
  voice_actors: VoiceActorInfo[];
}

export interface Recommendation {
  entry: {
    mal_id: number;
    title: string;
    images: {
      jpg: {
        large_image_url: string;
        image_url: string;
      };
    };
  };
}

export interface Staff {
  person: {
    name: string;
  };
  positions: string[];
}

export interface ThemeConfig {
  primary: string;
  secondary: string;
  background: string;
  accent: string;
  glow: string;
  pattern: 'leaf' | 'wave' | 'wall' | 'flame' | 'cursed' | 'sparks' | 'stars' | 'cyber' | 'blood' | 'aurora';
}
