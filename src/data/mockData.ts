import type { Anime, Character, Recommendation } from '../types';

export interface AnimeTheme {
  primary: string;
  secondary: string;
  background: string;
  accent: string;
  glow: string;
  pattern: 'leaf' | 'wave' | 'wall' | 'flame' | 'cursed' | 'sparks' | 'stars' | 'cyber' | 'blood' | 'aurora';
  glowColor: string;
}

export const ANIME_THEMES: Record<string, AnimeTheme> = {
  naruto: {
    primary: '#f97316', // orange-500
    secondary: '#ea580c', // orange-600
    background: 'from-orange-950/70 via-neutral-950/90 to-red-950/60',
    accent: '#facc15', // yellow-400
    glow: 'rgba(249, 115, 22, 0.45)',
    glowColor: '249, 115, 22',
    pattern: 'leaf'
  },
  one_piece: {
    primary: '#0284c7', // sky-600
    secondary: '#0369a1', // sky-700
    background: 'from-sky-950/70 via-slate-950/90 to-amber-950/50',
    accent: '#f59e0b', // amber-500
    glow: 'rgba(2, 132, 199, 0.45)',
    glowColor: '2, 132, 199',
    pattern: 'wave'
  },
  attack_on_titan: {
    primary: '#dc2626', // red-600
    secondary: '#991b1b', // red-800
    background: 'from-red-950/60 via-zinc-950/95 to-stone-900/60',
    accent: '#a8a29e', // stone-400
    glow: 'rgba(220, 38, 38, 0.45)',
    glowColor: '220, 38, 38',
    pattern: 'wall'
  },
  demon_slayer: {
    primary: '#e11d48', // rose-600
    secondary: '#000000', // black
    background: 'from-stone-950/80 via-rose-950/30 to-neutral-950/90',
    accent: '#fb7185', // rose-400
    glow: 'rgba(225, 29, 72, 0.5)',
    glowColor: '225, 29, 72',
    pattern: 'flame'
  },
  jujutsu_kaisen: {
    primary: '#6366f1', // indigo-500
    secondary: '#4f46e5', // indigo-600
    background: 'from-indigo-950/60 via-slate-950/90 to-violet-950/60',
    accent: '#c084fc', // purple-400
    glow: 'rgba(99, 102, 241, 0.45)',
    glowColor: '99, 102, 241',
    pattern: 'cursed'
  }
};

export interface GlobalTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  glow: string;
  glowColor: string;
}

export const GLOBAL_THEMES: GlobalTheme[] = [
  {
    id: 'emerald',
    name: 'Emerald Sage',
    primary: '#10b981',
    secondary: '#059669',
    accent: '#6ee7b7',
    glow: 'rgba(16, 185, 129, 0.45)',
    glowColor: '16, 185, 129'
  },
  {
    id: 'cyber',
    name: 'Cyber Neon',
    primary: '#06b6d4',
    secondary: '#0891b2',
    accent: '#67e8f9',
    glow: 'rgba(6, 182, 212, 0.45)',
    glowColor: '6, 182, 212'
  },
  {
    id: 'purple',
    name: 'Cursed Purple',
    primary: '#a855f7',
    secondary: '#9333ea',
    accent: '#d8b4fe',
    glow: 'rgba(168, 85, 247, 0.45)',
    glowColor: '168, 85, 247'
  },
  {
    id: 'crimson',
    name: 'Crimson Rose',
    primary: '#f43f5e',
    secondary: '#e11d48',
    accent: '#fda4af',
    glow: 'rgba(244, 63, 94, 0.45)',
    glowColor: '244, 63, 94'
  },
  {
    id: 'amber',
    name: 'Golden Amber',
    primary: '#f59e0b',
    secondary: '#d97706',
    accent: '#fcd34d',
    glow: 'rgba(245, 158, 11, 0.45)',
    glowColor: '245, 158, 11'
  }
];


function hslToRgbString(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const r = Math.round(255 * f(0));
  const g = Math.round(255 * f(8));
  const b = Math.round(255 * f(4));
  return `${r}, ${g}, ${b}`;
}

export const getAnimeTheme = (id: number, title: string, _genres: string[] = []): AnimeTheme => {
  const t = title.toLowerCase();
  if (t.includes('naruto') || t.includes('boruto')) return ANIME_THEMES.naruto;
  if (t.includes('one piece')) return ANIME_THEMES.one_piece;
  if (t.includes('attack on titan') || t.includes('shingeki no kyojin')) return ANIME_THEMES.attack_on_titan;
  if (t.includes('demon slayer') || t.includes('kimetsu no yaiba')) return ANIME_THEMES.demon_slayer;
  if (t.includes('jujutsu kaisen')) return ANIME_THEMES.jujutsu_kaisen;

  // Generate completely unique, non-repeating hues using golden-ratio spacing
  const hue1 = (id * 137.5) % 360;
  const hue2 = (hue1 + 45) % 360;
  const hueAccent = (hue1 + 180) % 360;

  const primary = `hsl(${hue1}, 85%, 55%)`;
  const secondary = `hsl(${hue2}, 85%, 40%)`;
  const accent = `hsl(${hueAccent}, 90%, 65%)`;
  const glow = `hsla(${hue1}, 85%, 55%, 0.45)`;
  
  const rgbString = hslToRgbString(hue1, 85, 55);

  const patterns: Array<AnimeTheme['pattern']> = ['leaf', 'wave', 'wall', 'flame', 'cursed', 'sparks', 'stars', 'cyber', 'blood', 'aurora'];
  const pattern = patterns[id % patterns.length];

  // Rich HSL background theme gradients
  const background = `from-neutral-950 via-[hsl(${Math.round(hue1)},60%,5%)] to-[hsl(${Math.round(hue2)},60%,7%)]`;

  return {
    primary,
    secondary,
    background,
    accent,
    glow,
    glowColor: rgbString,
    pattern
  };
};

export const mockAnimeList: Anime[] = [
  {
    mal_id: 20,
    title: 'Naruto',
    title_english: 'Naruto',
    title_japanese: 'ナルト',
    synopsis: 'Moments prior to Naruto Uzumaki\'s birth, a huge demon known as the Kyuubi, the Nine-Tailed Fox, attacked Konohagakure, the Hidden Leaf Village, and wreaked havoc. In order to put an end to the Kyuubi\'s rampage, the leader of the village, the Fourth Hokage, sacrificed his life and sealed the monstrous beast inside the newborn Naruto. Now, Naruto is a hyperactive and knuckle-headed ninja still living in Konohagakure. Shunned because of the Kyuubi inside him, Naruto struggles to find his place in the village, while his burning desire to become the Hokage of Konohagakure leads him not only to some great new friends, but also some deadly foes.',
    background: 'Naruto was serialized in Shueisha\'s Weekly Shounen Jump from 1999 to 2014, and released in 72 tankoubon volumes. It has been adapted into multiple anime projects, video games, movies, light novels, and spin-off manga.',
    images: {
      jpg: {
        image_url: 'https://cdn.myanimelist.net/images/anime/13/75509.jpg',
        small_image_url: 'https://cdn.myanimelist.net/images/anime/13/75509v.jpg',
        large_image_url: 'https://cdn.myanimelist.net/images/anime/13/75509l.jpg'
      }
    },
    trailer: {
      youtube_id: 'QczGoNoa568',
      url: 'https://www.youtube.com/watch?v=QczGoNoa568',
      embed_url: 'https://www.youtube.com/embed/QczGoNoa568?enablejsapi=1&wmode=opaque&autoplay=1',
      images: {
        maximum_image_url: 'https://img.youtube.com/vi/QczGoNoa568/maxresdefault.jpg'
      }
    },
    approved: true,
    status: 'Finished Airing',
    aired: {
      string: 'Oct 3, 2002 to Feb 8, 2007',
      prop: {
        from: { day: 3, month: 10, year: 2002 },
        to: { day: 8, month: 2, year: 2007 }
      }
    },
    duration: '23 min per ep',
    rating: 'PG-13 - Teens 13 or older',
    score: 8.0,
    scored_by: 1982736,
    rank: 642,
    popularity: 8,
    members: 2839201,
    favorites: 82736,
    type: 'TV',
    source: 'Manga',
    episodes: 220,
    season: 'Fall',
    year: 2002,
    genres: [
      { mal_id: 1, name: 'Action' },
      { mal_id: 2, name: 'Adventure' },
      { mal_id: 10, name: 'Fantasy' },
      { mal_id: 27, name: 'Shounen' }
    ],
    studios: [{ mal_id: 1, name: 'Pierrot' }],
    producers: [
      { mal_id: 16, name: 'TV Tokyo' },
      { mal_id: 17, name: 'Aniplex' }
    ]
  },
  {
    mal_id: 21,
    title: 'One Piece',
    title_english: 'One Piece',
    title_japanese: 'ワンピース',
    synopsis: 'Gol D. Roger was known as the "Pirate King," the strongest and most infamous being to have sailed the Grand Line. The capture and execution of Roger by the World Government brought a change throughout the world. His last words before his death revealed the existence of the greatest treasure in the world, One Piece. It was this revelation that brought about the Grand Age of Pirates, men who dreamed of finding One Piece—which promises an unlimited amount of riches and fame—and quite possibly the pinnacle of glory and the title of the Pirate King. Enter Monkey D. Luffy, a 17-year-old boy who defies your standard definition of a pirate. Luffy\'s reason for being a pirate is one of pure wonder: the thought of an exciting adventure that leads him to intriguing people and ultimately, the promised treasure. Following in the footsteps of his childhood hero, Luffy and his crew travel across the Grand Line, experiencing crazy adventures, unveiling dark mysteries and battling strong enemies, all in order to reach the most coveted of all fortunes—One Piece.',
    background: 'One Piece has been running since October 1999. It is one of the most successful and longest running anime series in history, based on the manga by Eiichiro Oda.',
    images: {
      jpg: {
        image_url: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg',
        small_image_url: 'https://cdn.myanimelist.net/images/anime/6/73245v.jpg',
        large_image_url: 'https://cdn.myanimelist.net/images/anime/6/73245l.jpg'
      }
    },
    trailer: {
      youtube_id: 'MCb13393YTQ',
      url: 'https://www.youtube.com/watch?v=MCb13393YTQ',
      embed_url: 'https://www.youtube.com/embed/MCb13393YTQ?enablejsapi=1&wmode=opaque&autoplay=1',
      images: {
        maximum_image_url: 'https://img.youtube.com/vi/MCb13393YTQ/maxresdefault.jpg'
      }
    },
    approved: true,
    status: 'Currently Airing',
    aired: {
      string: 'Oct 20, 1999 to ?',
      prop: {
        from: { day: 20, month: 10, year: 1999 },
        to: { day: null, month: null, year: null }
      }
    },
    duration: '24 min',
    rating: 'PG-13 - Teens 13 or older',
    score: 8.72,
    scored_by: 1392841,
    rank: 60,
    popularity: 20,
    members: 2289431,
    favorites: 219830,
    type: 'TV',
    source: 'Manga',
    episodes: 1100,
    season: 'Fall',
    year: 1999,
    genres: [
      { mal_id: 1, name: 'Action' },
      { mal_id: 2, name: 'Adventure' },
      { mal_id: 10, name: 'Fantasy' },
      { mal_id: 27, name: 'Shounen' }
    ],
    studios: [{ mal_id: 18, name: 'Toei Animation' }],
    producers: [
      { mal_id: 23, name: 'Fuji TV' },
      { mal_id: 24, name: 'TAP' }
    ]
  },
  {
    mal_id: 16498,
    title: 'Attack on Titan',
    title_english: 'Attack on Titan',
    title_japanese: '進撃の巨人',
    synopsis: 'Centuries ago, mankind was slaughtered to near extinction by monstrous humanoid creatures called Titans, forcing humans to hide in fear behind enormous concentric walls. What makes these giants truly terrifying is that their taste for human flesh is not born of hunger but what seems to be out of pleasure. To ensure their survival, the remnants of humanity began living within defensive barriers, resulting in one hundred years without a single titan encounter. However, that fragile calm is soon shattered when a colossal Titan manages to breach the supposedly impregnable outer wall, reigniting the fight for survival against the man-eating abominations. Eren Yeager pledges to dedicate his life to their eradication by joining the Survey Corps, an elite military unit that combats the merciless humanoids outside the protection of the walls.',
    background: 'Attack on Titan adapts the first 8 volumes of Hajime Isayama\'s award-winning manga of the same name. It won multiple awards and became a major pop culture phenomenon globally.',
    images: {
      jpg: {
        image_url: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg',
        small_image_url: 'https://cdn.myanimelist.net/images/anime/10/47347v.jpg',
        large_image_url: 'https://cdn.myanimelist.net/images/anime/10/47347l.jpg'
      }
    },
    trailer: {
      youtube_id: 'MGRm4IzK1SQ',
      url: 'https://www.youtube.com/watch?v=MGRm4IzK1SQ',
      embed_url: 'https://www.youtube.com/embed/MGRm4IzK1SQ?enablejsapi=1&wmode=opaque&autoplay=1',
      images: {
        maximum_image_url: 'https://img.youtube.com/vi/MGRm4IzK1SQ/maxresdefault.jpg'
      }
    },
    approved: true,
    status: 'Finished Airing',
    aired: {
      string: 'Apr 7, 2013 to Sep 29, 2013',
      prop: {
        from: { day: 7, month: 4, year: 2013 },
        to: { day: 29, month: 9, year: 2013 }
      }
    },
    duration: '24 min per ep',
    rating: 'R - 17+ (violence & profanity)',
    score: 8.54,
    scored_by: 2718290,
    rank: 120,
    popularity: 1,
    members: 3918230,
    favorites: 182739,
    type: 'TV',
    source: 'Manga',
    episodes: 25,
    season: 'Spring',
    year: 2013,
    genres: [
      { mal_id: 1, name: 'Action' },
      { mal_id: 8, name: 'Drama' },
      { mal_id: 41, name: 'Suspense' },
      { mal_id: 27, name: 'Shounen' }
    ],
    studios: [{ mal_id: 858, name: 'Wit Studio' }],
    producers: [
      { mal_id: 10, name: 'Production I.G' },
      { mal_id: 144, name: 'Pony Canyon' }
    ]
  },
  {
    mal_id: 38000,
    title: 'Demon Slayer: Kimetsu no Yaiba',
    title_english: 'Demon Slayer: Kimetsu no Yaiba',
    title_japanese: '鬼滅の刃',
    synopsis: 'Ever since the death of his father, the burden of supporting the family has fallen upon Tanjiro Kamado\'s shoulders. Though living impoverished on a remote mountain, the Kamado family are able to enjoy a relatively peaceful and happy life. One day, Tanjiro decides to go down to the local village to make a little money selling charcoal. On his way back, night falls, forcing Tanjiro to take shelter in the house of a strange man, who warns him of the existence of flesh-eating demons that lurk in the woods at night. When he finally arrives back home the next day, he is met with a horrifying sight—his whole family has been slaughtered, and the sole survivor, his sister Nezuko, has been turned into a bloodthirsty demon. Consumed by rage and hatred, Tanjiro swears to avenge his family and stick by his only remaining sibling, training to join the Demon Slayer Corps.',
    background: 'Demon Slayer is a massive international hit, setting absolute box office records for its sequel movie Mugen Train. Produced by ufotable, it is renowned for having some of the highest quality action animation in the industry.',
    images: {
      jpg: {
        image_url: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg',
        small_image_url: 'https://cdn.myanimelist.net/images/anime/1286/99889v.jpg',
        large_image_url: 'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg'
      }
    },
    trailer: {
      youtube_id: 'VQGCKyvzIM4',
      url: 'https://www.youtube.com/watch?v=VQGCKyvzIM4',
      embed_url: 'https://www.youtube.com/embed/VQGCKyvzIM4?enablejsapi=1&wmode=opaque&autoplay=1',
      images: {
        maximum_image_url: 'https://img.youtube.com/vi/VQGCKyvzIM4/maxresdefault.jpg'
      }
    },
    approved: true,
    status: 'Finished Airing',
    aired: {
      string: 'Apr 6, 2019 to Sep 28, 2019',
      prop: {
        from: { day: 6, month: 4, year: 2019 },
        to: { day: 28, month: 9, year: 2019 }
      }
    },
    duration: '23 min per ep',
    rating: 'R - 17+ (violence & profanity)',
    score: 8.49,
    scored_by: 2193821,
    rank: 145,
    popularity: 9,
    members: 2910283,
    favorites: 92837,
    type: 'TV',
    source: 'Manga',
    episodes: 26,
    season: 'Spring',
    year: 2019,
    genres: [
      { mal_id: 1, name: 'Action' },
      { mal_id: 10, name: 'Fantasy' },
      { mal_id: 27, name: 'Shounen' },
      { mal_id: 37, name: 'Supernatural' }
    ],
    studios: [{ mal_id: 43, name: 'ufotable' }],
    producers: [
      { mal_id: 17, name: 'Aniplex' },
      { mal_id: 1365, name: 'Shueisha' }
    ]
  },
  {
    mal_id: 40748,
    title: 'Jujutsu Kaisen',
    title_english: 'Jujutsu Kaisen',
    title_japanese: '呪術廻戦',
    synopsis: 'Idly indulging in baseless paranormal activities with the Occult Club, high schooler Yuuji Itadori spends his days at either the clubroom or the hospital, where he visits his bedridden grandfather. However, this leisurely lifestyle soon takes a turn for the strange when he unknowingly encounters a cursed item. Triggering a chain of supernatural occurrences, Yuuji finds himself suddenly thrust into the world of Cursed Energies—terrible beings formed from human malice and negativity—after swallowing the finger of Ryomen Sukuna, the Demon King. Experiencing firsthand the threat these Curses pose to society, Yuuji discovers his own talent to suppress Sukuna without losing control, leading him to the Tokyo Prefectural Jujutsu High School to train under Satoru Gojo.',
    background: 'Winner of Crunchyroll\'s Anime of the Year 2021 and 2024. Produced by MAPPA, based on the manga written and illustrated by Gege Akutami, serialized in Shueisha\'s Weekly Shōnen Jump.',
    images: {
      jpg: {
        image_url: 'https://cdn.myanimelist.net/images/anime/1122/109407.jpg',
        small_image_url: 'https://cdn.myanimelist.net/images/anime/1122/109407v.jpg',
        large_image_url: 'https://cdn.myanimelist.net/images/anime/1122/109407l.jpg'
      }
    },
    trailer: {
      youtube_id: 'hD5N2P424n8',
      url: 'https://www.youtube.com/watch?v=hD5N2P424n8',
      embed_url: 'https://www.youtube.com/embed/hD5N2P424n8?enablejsapi=1&wmode=opaque&autoplay=1',
      images: {
        maximum_image_url: 'https://img.youtube.com/vi/hD5N2P424n8/maxresdefault.jpg'
      }
    },
    approved: true,
    status: 'Finished Airing',
    aired: {
      string: 'Oct 3, 2020 to Mar 27, 2021',
      prop: {
        from: { day: 3, month: 10, year: 2020 },
        to: { day: 27, month: 3, year: 2021 }
      }
    },
    duration: '23 min per ep',
    rating: 'R - 17+ (violence & profanity)',
    score: 8.64,
    scored_by: 1823901,
    rank: 82,
    popularity: 15,
    members: 2481023,
    favorites: 109283,
    type: 'TV',
    source: 'Manga',
    episodes: 24,
    season: 'Fall',
    year: 2020,
    genres: [
      { mal_id: 1, name: 'Action' },
      { mal_id: 10, name: 'Fantasy' },
      { mal_id: 27, name: 'Shounen' },
      { mal_id: 37, name: 'Supernatural' }
    ],
    studios: [{ mal_id: 569, name: 'MAPPA' }],
    producers: [
      { mal_id: 143, name: 'Mainichi Broadcasting System' },
      { mal_id: 166, name: 'Movic' }
    ]
  },
  {
    mal_id: 52991,
    title: 'Frieren: Beyond Journey\'s End',
    title_english: 'Frieren: Beyond Journey\'s End',
    title_japanese: '葬送のフリーレン',
    synopsis: 'The demon king has been defeated, and the victorious hero party returns home before disbanding. The four—mage Frieren, hero Himmel, priest Heiter, and warrior Eisen—recall their decade-long journey as the moment to bid each other farewell arrives. But the passing of time is different for elves, thus Frieren witnesses her companions slowly pass away one by one. Before his death, Heiter manages to foist a young human apprentice named Fern onto Frieren. Driven by her regret for not getting to know her former comrades better, Frieren embarks on a journey to the land where souls rest, seeking to understand humans and their brief lives.',
    background: 'Frieren has taken the anime world by storm, becoming the highest-rated anime series of all time on MyAnimeList, surpassing Fullmetal Alchemist: Brotherhood.',
    images: {
      jpg: {
        image_url: 'https://cdn.myanimelist.net/images/anime/1015/138006.jpg',
        small_image_url: 'https://cdn.myanimelist.net/images/anime/1015/138006v.jpg',
        large_image_url: 'https://cdn.myanimelist.net/images/anime/1015/138006l.jpg'
      }
    },
    trailer: {
      youtube_id: 'qgQarPnxsFs',
      url: 'https://www.youtube.com/watch?v=qgQarPnxsFs',
      embed_url: 'https://www.youtube.com/embed/qgQarPnxsFs?enablejsapi=1&wmode=opaque&autoplay=1',
      images: {
        maximum_image_url: 'https://img.youtube.com/vi/qgQarPnxsFs/maxresdefault.jpg'
      }
    },
    approved: true,
    status: 'Finished Airing',
    aired: {
      string: 'Sep 29, 2023 to Mar 22, 2024',
      prop: {
        from: { day: 29, month: 9, year: 2023 },
        to: { day: 22, month: 3, year: 2024 }
      }
    },
    duration: '24 min per ep',
    rating: 'PG-13 - Teens 13 or older',
    score: 9.38,
    scored_by: 432901,
    rank: 1,
    popularity: 130,
    members: 890312,
    favorites: 31092,
    type: 'TV',
    source: 'Manga',
    episodes: 28,
    season: 'Fall',
    year: 2023,
    genres: [
      { mal_id: 2, name: 'Adventure' },
      { mal_id: 8, name: 'Drama' },
      { mal_id: 10, name: 'Fantasy' }
    ],
    studios: [{ mal_id: 11, name: 'Madhouse' }],
    producers: [
      { mal_id: 17, name: 'Aniplex' },
      { mal_id: 29, name: 'VAP' }
    ]
  }
];

export const mockCharacters: Record<number, Character[]> = {
  20: [ // Naruto
    {
      character: {
        mal_id: 17,
        name: 'Naruto Uzumaki',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/9/131317.jpg' } }
      },
      role: 'Main',
      voice_actors: [
        {
          person: {
            mal_id: 82,
            name: 'Junko Takeuchi',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/3/54823.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    },
    {
      character: {
        mal_id: 13,
        name: 'Sasuke Uchiha',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/9/108922.jpg' } }
      },
      role: 'Main',
      voice_actors: [
        {
          person: {
            mal_id: 13,
            name: 'Noriaki Sugiyama',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/3/54817.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    },
    {
      character: {
        mal_id: 145,
        name: 'Kakashi Hatake',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/7/283515.jpg' } }
      },
      role: 'Supporting',
      voice_actors: [
        {
          person: {
            mal_id: 15,
            name: 'Kazuhiko Inoue',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/1/54819.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    }
  ],
  21: [ // One Piece
    {
      character: {
        mal_id: 40,
        name: 'Monkey D. Luffy',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/9/310307.jpg' } }
      },
      role: 'Main',
      voice_actors: [
        {
          person: {
            mal_id: 12,
            name: 'Mayumi Tanaka',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/2/54784.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    },
    {
      character: {
        mal_id: 62,
        name: 'Roronoa Zoro',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/3/100534.jpg' } }
      },
      role: 'Main',
      voice_actors: [
        {
          person: {
            mal_id: 123,
            name: 'Kazuya Nakai',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/3/54787.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    }
  ],
  16498: [ // AOT
    {
      character: {
        mal_id: 40882,
        name: 'Eren Yeager',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/10/216849.jpg' } }
      },
      role: 'Main',
      voice_actors: [
        {
          person: {
            mal_id: 84,
            name: 'Yuki Kaji',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/1/54796.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    },
    {
      character: {
        mal_id: 40881,
        name: 'Mikasa Ackerman',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/9/215563.jpg' } }
      },
      role: 'Main',
      voice_actors: [
        {
          person: {
            mal_id: 111,
            name: 'Yui Ishikawa',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/2/54802.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    },
    {
      character: {
        mal_id: 37308,
        name: 'Levi Ackerman',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/2/241417.jpg' } }
      },
      role: 'Supporting',
      voice_actors: [
        {
          person: {
            mal_id: 118,
            name: 'Hiroshi Kamiya',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/3/54807.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    }
  ],
  38000: [ // Demon Slayer
    {
      character: {
        mal_id: 146826,
        name: 'Tanjiro Kamado',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/4/382348.jpg' } }
      },
      role: 'Main',
      voice_actors: [
        {
          person: {
            mal_id: 34965,
            name: 'Natsuki Hanae',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/1/54839.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    },
    {
      character: {
        mal_id: 146827,
        name: 'Nezuko Kamado',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/16/382281.jpg' } }
      },
      role: 'Main',
      voice_actors: [
        {
          person: {
            mal_id: 42597,
            name: 'Akari Kito',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/2/54841.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    }
  ],
  40748: [ // Jujutsu Kaisen
    {
      character: {
        mal_id: 160000,
        name: 'Yuji Itadori',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/16/424901.jpg' } }
      },
      role: 'Main',
      voice_actors: [
        {
          person: {
            mal_id: 47420,
            name: 'Junya Enoki',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/3/54848.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    },
    {
      character: {
        mal_id: 127963,
        name: 'Satoru Gojo',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/2/424888.jpg' } }
      },
      role: 'Supporting',
      voice_actors: [
        {
          person: {
            mal_id: 86,
            name: 'Yuichi Nakamura',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/1/54844.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    }
  ],
  52991: [ // Frieren
    {
      character: {
        mal_id: 180123,
        name: 'Frieren',
        images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/characters/4/525621.jpg' } }
      },
      role: 'Main',
      voice_actors: [
        {
          person: {
            mal_id: 43231,
            name: 'Atsumi Tanezaki',
            images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/voiceactors/3/54832.jpg' } }
          },
          language: 'Japanese'
        }
      ]
    }
  ]
};

export const mockRecommendations: Record<number, Recommendation[]> = {
  20: [ // Naruto -> One Piece, DBZ
    { entry: { mal_id: 21, title: 'One Piece', images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg', large_image_url: 'https://cdn.myanimelist.net/images/anime/6/73245l.jpg' } } } }
  ],
  21: [ // One Piece -> Naruto
    { entry: { mal_id: 20, title: 'Naruto', images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/anime/13/75509.jpg', large_image_url: 'https://cdn.myanimelist.net/images/anime/13/75509l.jpg' } } } }
  ],
  16498: [ // AOT -> Demon Slayer, Kaisen
    { entry: { mal_id: 40748, title: 'Jujutsu Kaisen', images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/anime/1122/109407.jpg', large_image_url: 'https://cdn.myanimelist.net/images/anime/1122/109407l.jpg' } } } }
  ],
  38000: [ // Demon Slayer -> Jujutsu Kaisen
    { entry: { mal_id: 40748, title: 'Jujutsu Kaisen', images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/anime/1122/109407.jpg', large_image_url: 'https://cdn.myanimelist.net/images/anime/1122/109407l.jpg' } } } }
  ],
  40748: [ // Jujutsu Kaisen -> Demon Slayer
    { entry: { mal_id: 38000, title: 'Demon Slayer: Kimetsu no Yaiba', images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg', large_image_url: 'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg' } } } }
  ],
  52991: [ // Frieren -> AOT
    { entry: { mal_id: 16498, title: 'Attack on Titan', images: { jpg: { image_url: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg', large_image_url: 'https://cdn.myanimelist.net/images/anime/10/47347l.jpg' } } } }
  ]
};

export const ANIME_CATEGORIES = [
  'Action', 'Adventure', 'Comedy', 'Romance', 'Fantasy', 'Horror', 'Sci-Fi', 
  'Isekai', 'Shounen', 'Shoujo', 'Sports', 'Mystery', 'Drama', 'Slice of Life', 
  'Thriller', 'Supernatural', 'Historical', 'Psychological'
];
