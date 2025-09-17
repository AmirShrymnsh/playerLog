export interface Game {
  id: string;
  name: string;
  developer: string;
  cover: string;
  status: 'playing' | 'finished' | 'backlog';
  rating?: number;
  review?: string;
  playtime?: number;
  dateStarted?: string;
  dateFinished?: string;
  emojiReactions?: string[];
  speedrunTimes?: {
    anyPercent?: string;
    hundredPercent?: string;
    noGlitch?: string;
  };
  achievements?: {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlockedAt: string;
    isVerified: boolean;
  }[];
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  bio: string;
  gamesLogged: number;
  totalPlaytime: number;
  averageRating: number;
  favoriteGenre: string;
}

export const mockUser: User = {
  id: '1',
  username: 'GameMaster42',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
  bio: 'Passionate gamer who loves RPGs and indie games. Currently obsessed with Elden Ring!',
  gamesLogged: 12,
  totalPlaytime: 847,
  averageRating: 4.2,
  favoriteGenre: 'RPG'
};

export const mockGames: Game[] = [
  {
    id: '1',
    name: 'Elden Ring',
    developer: 'FromSoftware',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'playing',
    rating: 5,
    review: 'Absolutely incredible open-world experience. The combat is challenging but fair, and the world design is breathtaking. Every corner holds a new discovery.',
    playtime: 156,
    dateStarted: '2024-02-25',
    emojiReactions: ['🔥', '💀', '⚔️'],
    speedrunTimes: {
      anyPercent: '2:34:12',
      hundredPercent: '4:12:45'
    },
    achievements: [
      {
        id: '1',
        name: 'Elden Lord',
        description: 'Become the Elden Lord',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2024-03-15',
        isVerified: true
      },
      {
        id: '2',
        name: 'Legendary Ashes',
        description: 'Collect all legendary spirit ashes',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2024-03-10',
        isVerified: true
      }
    ]
  },
  {
    id: '2',
    name: 'Cyberpunk 2077',
    developer: 'CD Projekt Red',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'finished',
    rating: 4,
    review: 'After the patches, this game is finally what it should have been at launch. Great story, amazing world design, and the combat is smooth.',
    playtime: 89,
    dateStarted: '2023-12-01',
    dateFinished: '2024-01-15',
    emojiReactions: ['🤖', '🌃', '💻'],
    achievements: [
      {
        id: '3',
        name: 'The Sun',
        description: 'Complete the main story',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2024-01-15',
        isVerified: true
      }
    ]
  },
  {
    id: '3',
    name: 'Hollow Knight',
    developer: 'Team Cherry',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'finished',
    rating: 5,
    review: 'Masterpiece of metroidvania design. The art style, music, and gameplay are all perfect. One of my favorite games ever.',
    playtime: 67,
    dateStarted: '2023-08-10',
    dateFinished: '2023-09-20',
    emojiReactions: ['🦗', '⚔️', '🎵'],
    speedrunTimes: {
      anyPercent: '1:45:23',
      noGlitch: '2:12:45'
    },
    achievements: [
      {
        id: '4',
        name: 'Pure Completion',
        description: 'Complete the game at 112%',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2023-09-20',
        isVerified: true
      },
      {
        id: '5',
        name: 'Speed Completion',
        description: 'Complete the game in under 5 hours',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2023-09-15',
        isVerified: true
      }
    ]
  },
  {
    id: '4',
    name: 'Stardew Valley',
    developer: 'ConcernedApe',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'playing',
    rating: 4,
    review: 'Perfect cozy game. Love the farming mechanics and the community aspect. Great for relaxing after a long day.',
    playtime: 234,
    dateStarted: '2023-11-01',
    emojiReactions: ['🌾', '🐔', '💕'],
    achievements: [
      {
        id: '6',
        name: 'Master Farmer',
        description: 'Reach farming level 10',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2024-02-20',
        isVerified: true
      }
    ]
  },
  {
    id: '5',
    name: 'God of War Ragnarök',
    developer: 'Santa Monica Studio',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'finished',
    rating: 5,
    review: 'Epic conclusion to Kratos and Atreus story. The combat is brutal and satisfying, and the story is emotionally powerful.',
    playtime: 45,
    dateStarted: '2023-11-09',
    dateFinished: '2023-12-01',
    emojiReactions: ['⚡', '🗡️', '👨‍👦'],
    achievements: [
      {
        id: '7',
        name: 'Ragnarök',
        description: 'Complete the main story',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2023-12-01',
        isVerified: true
      }
    ]
  },
  {
    id: '6',
    name: 'Celeste',
    developer: 'Maddy Makes Games',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'finished',
    rating: 5,
    review: 'Incredible platformer with a touching story about mental health. The difficulty is perfect - challenging but never unfair.',
    playtime: 23,
    dateStarted: '2023-07-15',
    dateFinished: '2023-07-25',
    emojiReactions: ['🏔️', '💜', '🎵'],
    speedrunTimes: {
      anyPercent: '0:45:12'
    },
    achievements: [
      {
        id: '8',
        name: 'Golden',
        description: 'Complete all golden strawberries',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2023-08-10',
        isVerified: false
      }
    ]
  },
  {
    id: '7',
    name: 'The Witcher 3: Wild Hunt',
    developer: 'CD Projekt Red',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'backlog',
    rating: undefined,
    review: undefined,
    playtime: undefined,
    emojiReactions: ['🐺', '⚔️', '🧙‍♂️']
  },
  {
    id: '8',
    name: 'Red Dead Redemption 2',
    developer: 'Rockstar Games',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'backlog',
    rating: undefined,
    review: undefined,
    playtime: undefined,
    emojiReactions: ['🤠', '🐎', '🔫']
  },
  {
    id: '9',
    name: 'Portal 2',
    developer: 'Valve',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'finished',
    rating: 5,
    review: 'Brilliant puzzle game with amazing humor. The co-op mode is fantastic too. A perfect sequel.',
    playtime: 12,
    dateStarted: '2023-06-01',
    dateFinished: '2023-06-05',
    emojiReactions: ['🧪', '🎭', '🧠'],
    achievements: [
      {
        id: '9',
        name: 'Portal Master',
        description: 'Complete all test chambers',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2023-06-05',
        isVerified: true
      }
    ]
  },
  {
    id: '10',
    name: 'Hades',
    developer: 'Supergiant Games',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'playing',
    rating: 4,
    review: 'Addictive roguelike with amazing art and music. The story progression is clever and keeps you coming back.',
    playtime: 78,
    dateStarted: '2024-01-01',
    emojiReactions: ['⚡', '🏛️', '🎵'],
    achievements: [
      {
        id: '10',
        name: 'Escape Artist',
        description: 'Escape from the Underworld',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2024-01-15',
        isVerified: true
      }
    ]
  },
  {
    id: '11',
    name: 'Outer Wilds',
    developer: 'Mobius Digital',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'finished',
    rating: 5,
    review: 'One of the most unique gaming experiences ever. The sense of discovery and wonder is unmatched. A true masterpiece.',
    playtime: 34,
    dateStarted: '2023-10-01',
    dateFinished: '2023-10-15',
    emojiReactions: ['🚀', '🌌', '🎵'],
    achievements: [
      {
        id: '11',
        name: 'Archaeologist',
        description: 'Discover all ancient texts',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=32&h=32&fit=crop',
        unlockedAt: '2023-10-15',
        isVerified: true
      }
    ]
  },
  {
    id: '12',
    name: 'Disco Elysium',
    developer: 'ZA/UM',
    cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'backlog',
    rating: undefined,
    review: undefined,
    playtime: undefined,
    emojiReactions: ['🕵️', '🧠', '🎭']
  }
];

export const popularGames = [
  'Baldur\'s Gate 3',
  'Starfield',
  'Zelda: Tears of the Kingdom',
  'Spider-Man 2',
  'Final Fantasy XVI',
  'Resident Evil 4 Remake',
  'Street Fighter 6',
  'Mortal Kombat 1',
  'Diablo IV',
  'Dead Space Remake'
]; 