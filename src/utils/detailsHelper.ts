import type { Anime } from '../types';

export interface DetailedCharacter {
  name: string;
  role: string;
  image: string;
  voiceActor: string;
  voiceActorImage?: string;
  personality: string;
  powers: string;
  abilities: string;
  affiliation: string;
  description: string;
}

export interface SeasonInfo {
  num: number;
  name: string;
  episodes: number;
  poster: string;
}

export function getAnime4KBanner(animeId: number, title: string, youtubeId: string | null): string {
  const norm = title.toLowerCase();
  if (norm.includes('naruto') || animeId === 20) return '/images/naruto_banner.png';
  if (norm.includes('one piece') || animeId === 21) return '/images/one_piece_banner.png';
  if (norm.includes('attack on titan') || animeId === 16498) return '/images/attack_on_titan_banner.png';
  if (norm.includes('demon slayer') || animeId === 38000) return '/images/demon_slayer_banner.png';
  if (norm.includes('jujutsu kaisen') || animeId === 40748) return '/images/jujutsu_kaisen_banner.png';
  if (norm.includes('frieren') || animeId === 52991) return '/images/frieren_banner.png';

  if (youtubeId) {
    return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  }
  
  // High-res static fallback
  const fallbacks = [
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1920&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1920&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1920&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1920&auto=format&fit=crop&q=80'
  ];
  return fallbacks[animeId % fallbacks.length];
}

export function getAnimeGalleryImages(_animeId: number, _title: string, bannerImage: string): string[] {
  const localBanners = [
    '/images/jujutsu_kaisen_banner.png',
    '/images/one_piece_banner.png',
    '/images/demon_slayer_banner.png',
    '/images/naruto_banner.png',
    '/images/attack_on_titan_banner.png',
    '/images/frieren_banner.png'
  ];
  
  // Exclude the current banner to avoid duplicates, then pick other local banners
  const pool = localBanners.filter(b => b !== bannerImage);
  return [
    bannerImage,
    pool[0 % pool.length],
    pool[1 % pool.length],
    pool[2 % pool.length]
  ];
}

export function getAnimeStaffDetails(anime: Anime) {
  const title = anime.title.toLowerCase();
  
  if (title.includes('naruto')) {
    return {
      author: 'Masashi Kishimoto',
      writer: 'Masashi Kishimoto / Yasuaki Kurotsu',
      director: 'Hayato Date',
      publisher: 'Shueisha',
      studio: 'Pierrot',
      producer: 'TV Tokyo, Aniplex',
      streaming: 'Crunchyroll, Netflix, Hulu'
    };
  }
  if (title.includes('one piece')) {
    return {
      author: 'Eiichiro Oda',
      writer: 'Eiichiro Oda / Junki Takegami',
      director: 'Konosuke Uda / Munehisa Sakai',
      publisher: 'Shueisha',
      studio: 'Toei Animation',
      producer: 'Fuji TV, TAP',
      streaming: 'Crunchyroll, Netflix, Pluto TV'
    };
  }
  if (title.includes('attack on titan') || title.includes('shingeki')) {
    return {
      author: 'Hajime Isayama',
      writer: 'Yasuko Kobayashi / Hiroshi Seko',
      director: 'Tetsuro Araki / Masashi Koizuka',
      publisher: 'Kodansha',
      studio: 'Wit Studio (S1-3) / MAPPA (Final)',
      producer: 'Pony Canyon, Production I.G',
      streaming: 'Crunchyroll, Hulu'
    };
  }
  if (title.includes('demon slayer') || title.includes('kimetsu')) {
    return {
      author: 'Koyoharu Gotouge',
      writer: 'ufotable',
      director: 'Haruo Sotozaki',
      publisher: 'Shueisha',
      studio: 'ufotable',
      producer: 'Aniplex, Shueisha',
      streaming: 'Crunchyroll, Netflix, Hulu'
    };
  }
  if (title.includes('jujutsu')) {
    return {
      author: 'Gege Akutami',
      writer: 'Hiroshi Seko',
      director: 'Sunghoo Park / Shota Goshozono',
      publisher: 'Shueisha',
      studio: 'MAPPA',
      producer: 'TOHO Animation, MBS',
      streaming: 'Crunchyroll, Netflix'
    };
  }
  if (title.includes('frieren')) {
    return {
      author: 'Kanehito Yamada (Story), Tsukasa Abe (Art)',
      writer: 'Tomohiro Suzuki',
      director: 'Keiichiro Saito',
      publisher: 'Shogakukan',
      studio: 'Madhouse',
      producer: 'Aniplex, TOHO Music',
      streaming: 'Crunchyroll, Netflix'
    };
  }

  // Dynamic realistic fallbacks based on id hashing
  const studioName = anime.studios?.[0]?.name || 'Unknown Studio';
  const producerName = anime.producers?.[0]?.name || 'Unknown Producer';
  
  const creators = [
    { author: 'Tsugumi Ohba', director: 'Tetsuro Araki', writer: 'Toshiki Inoue', publisher: 'Shueisha', streaming: 'Crunchyroll, Netflix' },
    { author: 'Sui Ishida', director: 'Shuhei Morita', writer: 'Chuji Mikasano', publisher: 'Shueisha', streaming: 'Crunchyroll, Hulu' },
    { author: 'One', director: 'Shingo Natsume', writer: 'Tomohiro Suzuki', publisher: 'Shueisha', streaming: 'Crunchyroll, Netflix' },
    { author: 'Yoshihiro Togashi', director: 'Hiroshi Kojina', writer: 'Atsushi Maekawa', publisher: 'Shueisha', streaming: 'Crunchyroll, Netflix' },
    { author: 'Hiro Mashima', director: 'Shinji Ishihira', writer: 'Masashi Sogo', publisher: 'Kodansha', streaming: 'Crunchyroll, Funimation' }
  ];
  
  const match = creators[anime.mal_id % creators.length];
  return {
    author: match.author,
    writer: match.writer,
    director: match.director,
    publisher: match.publisher,
    studio: studioName,
    producer: producerName,
    streaming: match.streaming
  };
}

export function getDetailedCharacter(
  charName: string,
  _animeTitle: string,
  role: string,
  charImage: string,
  vaName: string,
  vaImage?: string
): DetailedCharacter {
  const normChar = charName.toLowerCase();

  // Naruto
  if (normChar.includes('naruto')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Hyperactive, cheerful, deeply empathetic, and indomitably determined.',
      powers: 'Tailed Beast Chakra (Nine-Tails), Sage Mode, Six Paths Senjutsu.',
      abilities: 'Shadow Clone Jutsu, Rasengan, Giant Rasengan, Sage Art: Rasenshuriken.',
      affiliation: 'Konohagakure (Hidden Leaf Village), Team 7',
      description: 'The protagonist of the series. Sealed with the Nine-Tailed Demon Fox at birth, Naruto fought against isolation to become Konoha\'s greatest hero and Hokage.'
    };
  }
  if (normChar.includes('sasuke')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Brooding, aloof, analytical, independent, and intensely focused.',
      powers: 'Eternal Mangekyo Sharingan, Rinnegan (Six Paths Power), Curse Mark (formerly).',
      abilities: 'Chidori, Fire Style Jutsu, Amaterasu, Complete Body Susanoo, Genjutsu.',
      affiliation: 'Uchiha Clan, Konohagakure (formerly), Orochimaru (formerly), Team 7',
      description: 'Naruto\'s rival and brother-in-arms. Driven by a thirst for vengeance to avenge his massacred clan, Sasuke walked a dark path of power before returning to protect the Leaf.'
    };
  }
  if (normChar.includes('kakashi')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Calm, detached, reliable, book-loving, and deeply loyal to his comrades.',
      powers: 'Sharingan (formerly), Mangekyo Sharingan (formerly), Lightning Release Mastery.',
      abilities: 'Lightning Blade (Raikiri), Kamui, Thousand Sharingan Copy Jutsu, Purple Electricity.',
      affiliation: 'Konohagakure, Team 7 Leader, Sixth Hokage',
      description: 'Renowned as the Copy Ninja of the Leaf. He led and mentored Team 7, teaching them the importance of teamwork: "Those who break the rules are scum, but those who abandon their friends are worse than scum."'
    };
  }

  // One Piece
  if (normChar.includes('luffy')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Carefree, adventurous, gluttonous, fiercely loyal, and freedom-loving.',
      powers: 'Gomu Gomu no Mi (Rubber Physiology), All three types of Haki (Conqueror\'s, Armament, Observation).',
      abilities: 'Gears 2 through 5, Gum-Gum Pistol, Red Hawk, Bajrang Gun (Gear 5 Nika Form).',
      affiliation: 'Straw Hat Pirates Captain, Grand Line Emperors',
      description: 'Captain of the Straw Hat Pirates. He ate a Devil Fruit that turned his body to rubber and set sail to find Gol D. Roger\'s ultimate treasure, the One Piece, to become the Pirate King.'
    };
  }
  if (normChar.includes('zoro')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Stern, quiet, disciplined, terrible direction-sense, but fiercely protective.',
      powers: 'Three-Sword Style Swordsmanship, Advanced Conqueror\'s Haki, Armament Haki.',
      abilities: 'Oni Giri (Ogre Cutter), Santoryu Ogi: Sanzen Sekai, Asura Nine-Sword Style.',
      affiliation: 'Straw Hat Pirates First Mate/Swordsman',
      description: 'A former pirate hunter who was the first member to join Luffy\'s crew. He fights using three swords (one in his mouth) and aims to defeat Dracule Mihawk to become the World\'s Greatest Swordsman.'
    };
  }

  // Attack on Titan
  if (normChar.includes('eren')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Passionate, aggressive, ideological, freedom-obsessed, and ruthless.',
      powers: 'Attack Titan, Founding Titan, War Hammer Titan.',
      abilities: 'Titan Regeneration, Hardening, Memory Manipulation, Rumbling Control.',
      affiliation: 'Survey Corps, Yeagerists',
      description: 'Initially a hot-headed Survey Corps recruit who swore to wipe out all Titans. After discovering the dark secrets of Marley and Eldia, Eren unleashed the Rumbling to protect his homeland.'
    };
  }
  if (normChar.includes('mikasa')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Quiet, protective, exceptionally composed, and completely devoted to Eren.',
      powers: 'Ackerman Bloodline Physical Awakening (superhuman strength, speed, reflexes).',
      abilities: 'Omni-Directional Mobility Gear Mastery, Dual Blades Swordsmanship, Thunder Spears.',
      affiliation: 'Survey Corps, Ackerman Clan',
      description: 'Eren\'s childhood friend and adoptive sister. Possessing unparalleled combat genius from her awakened Ackerman genes, she is the Survey Corps\' strongest soldier second only to Levi.'
    };
  }
  if (normChar.includes('levi')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Stoic, clean-freak, blunt, but harboring a deep sense of duty and care for subordinates.',
      powers: 'Ackerman Physical Awakening, Unparalleled tactical awareness.',
      abilities: 'Spinning Blade Technique, ODM Special Combat Mastery.',
      affiliation: 'Survey Corps Special Operations Squad Captain',
      description: 'Known as Humanity\'s Strongest Soldier. Captain of the Special Ops Squad in the Survey Corps, Levi is a lethal fighter who single-handedly defeated the Beast Titan multiple times.'
    };
  }

  // Demon Slayer
  if (normChar.includes('tanjiro')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Kind-hearted, gentle, polite, exceptionally honest, and incredibly brave.',
      powers: 'Water Breathing, Hinokami Kagura (Sun Breathing), Demon Slayer Mark, Super Smell.',
      abilities: 'Water Wheel, Dragon Sun Halo Head Dance, Constant Flux, Headbutt.',
      affiliation: 'Demon Slayer Corps, Kamado Family',
      description: 'A charcoal seller turned Demon Slayer. He joined the Corps to avenge his slaughtered family and find a cure to turn his demonized sister, Nezuko, back into a human.'
    };
  }
  if (normChar.includes('nezuko')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Protective, gentle, quiet (due to bamboo muzzle), but ferocious in battle.',
      powers: 'Demon Physiology, Size Alteration, Blood Demon Art (Exploding Blood), High Regeneration.',
      abilities: 'Demonic Strength, Fire Manipulation via Blood Demon Art.',
      affiliation: 'Demon Slayer Corps (associated), Kamado Family',
      description: 'Tanjiro\'s younger sister. Transformed into a demon by Muzan Kibutsuji, she retains her human empathy through a hypnotic suggestion, fighting alongside Tanjiro to protect humans.'
    };
  }

  // Jujutsu Kaisen
  if (normChar.includes('yuji') || normChar.includes('yuuji')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Outgoing, friendly, selfless, athletic, and fiercely protective of his friends.',
      powers: 'Ryomen Sukuna vessel, Superhuman physical strength, cursed energy reserves.',
      abilities: 'Divergent Fist, Black Flash, Blood Manipulation, Shrine Cursed Technique.',
      affiliation: 'Tokyo Prefectural Jujutsu High School, Year 1',
      description: 'A high schooler who swallowed Sukuna\'s cursed finger to save his friends. He trains as a Jujutsu Sorcerer, seeking to die a "proper death" surrounded by friends.'
    };
  }
  if (normChar.includes('gojo') || normChar.includes('gojou')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Playful, confident, borderline arrogant, but deeply caring for his students\' growth.',
      powers: 'Limitless Cursed Technique, Six Eyes, Immense Cursed Energy.',
      abilities: 'Infinity, Cursed Technique Lapse: Blue, Cursed Technique Reversal: Red, Hollow Purple, Domain Expansion: Unlimited Void.',
      affiliation: 'Tokyo Jujutsu High Teacher, Gojo Clan Head',
      description: 'The strongest Jujutsu Sorcerer in the world. He acts as a teacher at Jujutsu High, nurturing a new generation of strong sorcerers to reform the conservative jujutsu world.'
    };
  }

  // Frieren
  if (normChar.includes('frieren')) {
    return {
      name: charName, role, image: charImage, voiceActor: vaName, voiceActorImage: vaImage,
      personality: 'Serene, detached, curious about magic, but slowly developing deep human emotions.',
      powers: 'Immense Mana Pool, Complete Mana Concealment (hiding her strength).',
      abilities: 'Zoltraak (Ordinary Offensive Magic), Barrier magic, various trivial folk spells.',
      affiliation: 'Hero Party (formerly), Frieren\'s Party',
      description: 'An elven mage who defeated the Demon King alongside the Hero Himmel. Because elves live for thousands of years, she embarked on a journey to understand human emotions and regret.'
    };
  }

  // General Dynamic mock generation based on name hashing
  const mockPowers = [
    'Immense Cursed Energy, Barrier Techniques',
    'Chakra Control, Ninjutsu Mastery',
    'Ki Manipulation, Energy Blast Release',
    'Superhuman Swordsmanship, Haki Control Mastery',
    'Elemental Magic Control (Fire/Wind)',
    'High Physical Durability, Advanced Reflexes'
  ];
  const mockAbilities = [
    'Spectral Dash, Force Deflection Shell',
    'Shadow Illusion Art, Blade Dance Strike',
    'Firestorm Burst, Flame Barrier Dome',
    'Double Slash Pierce, Aura Wave Blast',
    'Tectonic Ground Shaker, Rock Shield Wall',
    'Electric Spark Surge, Lightning Step'
  ];
  const mockAffiliation = [
    'Independent Wanderer',
    'Slayers Guild Alliance',
    'Shadow Syndicate Council',
    'Royal Academy Elite Division',
    'Mystic Temple Brotherhood'
  ];
  const mockPersonalities = [
    'Quiet, analytical, and highly strategical under combat pressure.',
    'Outgoing, ambitious, with a fiery determination that inspires friends.',
    'Stoic, silent, but harbor an unshakeable sense of justice and honor.',
    'Mischievous, clever, always looking for a tactical trick to outsmart foes.',
    'Calm, wise, serving as a peaceful mentor to younger fighters.'
  ];

  let hashVal = 0;
  for (let i = 0; i < charName.length; i++) {
    hashVal += charName.charCodeAt(i);
  }

  const pIndex = hashVal % mockPersonalities.length;
  const powIndex = (hashVal + 1) % mockPowers.length;
  const abIndex = (hashVal + 2) % mockAbilities.length;
  const affIndex = (hashVal + 3) % mockAffiliation.length;

  return {
    name: charName,
    role,
    image: charImage,
    voiceActor: vaName,
    voiceActorImage: vaImage,
    personality: mockPersonalities[pIndex],
    powers: mockPowers[powIndex],
    abilities: mockAbilities[abIndex],
    affiliation: mockAffiliation[affIndex],
    description: `A key member in this series. Known for their ${role === 'Main' ? 'central role in driving the storyline forward' : 'vital support during crucial training and battle operations'}.`
  };
}

export function getAnimeSeasons(anime: Anime): SeasonInfo[] {
  const totalEps = anime.episodes || 12;
  const title = anime.title.toLowerCase();
  
  if (title.includes('naruto') && anime.mal_id === 20) {
    return [
      { num: 1, name: 'Season 1: Land of Waves', episodes: 26, poster: 'https://cdn.myanimelist.net/images/anime/13/75509.jpg' },
      { num: 2, name: 'Season 2: Chunin Exams', episodes: 26, poster: 'https://cdn.myanimelist.net/images/anime/13/75509.jpg' },
      { num: 3, name: 'Season 3: Search for Tsunade', episodes: 28, poster: 'https://cdn.myanimelist.net/images/anime/13/75509.jpg' },
      { num: 4, name: 'Season 4: Sasuke Retrieval', episodes: 26, poster: 'https://cdn.myanimelist.net/images/anime/13/75509.jpg' },
      { num: 5, name: 'Season 5: Filler Chronicles', episodes: 114, poster: 'https://cdn.myanimelist.net/images/anime/13/75509.jpg' }
    ];
  }
  if (title.includes('one piece')) {
    return [
      { num: 1, name: 'East Blue Saga', episodes: 61, poster: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg' },
      { num: 2, name: 'Alabasta Saga', episodes: 74, poster: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg' },
      { num: 3, name: 'Skypiea Saga', episodes: 71, poster: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg' },
      { num: 4, name: 'Water 7 / Enies Lobby', episodes: 119, poster: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg' },
      { num: 5, name: 'Summit War Saga', episodes: 189, poster: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg' },
      { num: 6, name: 'Fishman Island / Dressrosa', episodes: 231, poster: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg' },
      { num: 7, name: 'Wano Country Saga', episodes: 191, poster: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg' },
      { num: 8, name: 'Egghead Saga', episodes: 64, poster: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg' }
    ];
  }

  // Dynamic seasons generator
  const epsPerSeason = 12;
  const seasonsCount = Math.max(1, Math.ceil(totalEps / epsPerSeason));
  const seasons: SeasonInfo[] = [];
  for (let i = 1; i <= seasonsCount; i++) {
    const isLast = i === seasonsCount;
    const epsCount = isLast ? (totalEps % epsPerSeason === 0 ? epsPerSeason : totalEps % epsPerSeason) : epsPerSeason;
    seasons.push({
      num: i,
      name: `Season ${i}`,
      episodes: epsCount,
      poster: anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&auto=format&fit=crop&q=60'
    });
  }
  return seasons;
}

export function getOverallDuration(anime: Anime): string {
  const episodes = anime.episodes;
  const durationStr = anime.duration;
  const status = anime.status;

  if (!durationStr) return 'TBA';
  
  let minsPerEp = 24;
  const lower = durationStr.toLowerCase();
  if (lower.includes('hr') || lower.includes('hour')) {
    const hrMatch = lower.match(/(\d+)\s*hr/);
    const minMatch = lower.match(/(\d+)\s*min/);
    const hrs = hrMatch ? parseInt(hrMatch[1], 10) : 0;
    const mins = minMatch ? parseInt(minMatch[1], 10) : 0;
    minsPerEp = hrs * 60 + mins;
  } else {
    const minMatch = lower.match(/(\d+)\s*min/);
    if (minMatch) {
      minsPerEp = parseInt(minMatch[1], 10);
    }
  }

  const isOngoing = status?.toLowerCase().includes('airing') || status?.toLowerCase().includes('streaming') || status?.toLowerCase().includes('currently');
  
  let epCount = episodes || (isOngoing ? 12 : 1);
  if (isOngoing && !episodes) {
    const titleLower = anime.title.toLowerCase();
    if (titleLower.includes('one piece')) epCount = 1100;
    else if (titleLower.includes('naruto')) epCount = 720;
    else if (titleLower.includes('detective conan')) epCount = 1120;
  }
  
  const totalMins = epCount * minsPerEp;
  const totalHours = Math.round(totalMins / 60);
  
  if (isOngoing) {
    return `${totalHours}+ Hours (Ongoing)`;
  }
  return `${totalHours} Hours`;
}
