import { create } from "zustand";
import type { Content, ViewingHistory, WatchlistItem, Download, Profile, Genre, Episode } from "@/types";

interface StoreState {
  // Content
  featuredContent: Content[];
  trendingContent: Content[];
  continueWatching: ViewingHistory[];
  myList: WatchlistItem[];
  downloads: Download[];
  genres: Genre[];
  
  // Current selection
  selectedContent: Content | null;
  selectedProfile: Profile | null;
  profiles: Profile[];
  
  // Search
  searchQuery: string;
  searchResults: Content[];
  isSearching: boolean;
  
  // Player
  currentPlaybackTime: number;
  isPlaying: boolean;
  selectedQuality: "auto" | "480p" | "720p" | "1080p" | "4k";
  
  // Actions
  setFeaturedContent: (content: Content[]) => void;
  setTrendingContent: (content: Content[]) => void;
  setContinueWatching: (history: ViewingHistory[]) => void;
  setMyList: (list: WatchlistItem[]) => void;
  addToMyList: (content: Content) => void;
  removeFromMyList: (contentId: string) => void;
  isInMyList: (contentId: string) => boolean;
  setSelectedContent: (content: Content | null) => void;
  setSelectedProfile: (profile: Profile | null) => void;
  setSearchQuery: (query: string) => void;
  performSearch: (query: string) => void;
  updatePlaybackProgress: (contentId: string, timeSeconds: number, totalSeconds: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setSelectedQuality: (quality: "auto" | "480p" | "720p" | "1080p" | "4k") => void;
  addDownload: (content: Content, quality: "480p" | "720p" | "1080p" | "4k") => void;
  removeDownload: (downloadId: string) => void;
  loadInitialData: () => void;
}

const mockGenres: Genre[] = [
  { id: "1", name: "Action", icon: "flame" },
  { id: "2", name: "Comedy", icon: "happy" },
  { id: "3", name: "Drama", icon: "heart" },
  { id: "4", name: "Sci-Fi", icon: "planet" },
  { id: "5", name: "Horror", icon: "skull" },
  { id: "6", name: "Romance", icon: "heart-circle" },
  { id: "7", name: "Documentary", icon: "videocam" },
  { id: "8", name: "Animation", icon: "color-palette" },
];

const mockCast = [
  { id: "1", name: "Emma Stone", character: "Mia Dolan", photoUrl: "https://randomuser.me/api/portraits/women/1.jpg" },
  { id: "2", name: "Ryan Gosling", character: "Sebastian Wilder", photoUrl: "https://randomuser.me/api/portraits/men/1.jpg" },
  { id: "3", name: "John Boyega", character: "Jake Pentecost", photoUrl: "https://randomuser.me/api/portraits/men/2.jpg" },
  { id: "4", name: "Scarlett Johansson", character: "Black Widow", photoUrl: "https://randomuser.me/api/portraits/women/2.jpg" },
];

const mockContent: Content[] = [
  {
    id: "1",
    title: "Midnight Symphony",
    description: "A virtuoso pianist discovers a mysterious melody that unlocks memories of a past life, leading her on a journey through time and music to find her true destiny.",
    genres: ["Drama", "Romance", "Music"],
    releaseYear: 2024,
    durationMinutes: 142,
    rating: 8.7,
    contentRating: "PG-13",
    posterUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800",
    backdropUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200",
    trailerUrl: "https://example.com/trailer1.mp4",
    cast: mockCast,
    director: "Sofia Chen",
    availableQualities: ["480p", "720p", "1080p", "4k"],
    type: "movie",
    matchScore: 98,
  },
  {
    id: "2",
    title: "Neon Horizons",
    description: "In a cyberpunk future, a hacker collective races against time to expose a corporate conspiracy that could reshape humanity forever.",
    genres: ["Sci-Fi", "Action", "Thriller"],
    releaseYear: 2024,
    durationMinutes: 156,
    rating: 9.1,
    contentRating: "R",
    posterUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800",
    backdropUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200",
    trailerUrl: "https://example.com/trailer2.mp4",
    cast: mockCast,
    director: "Marcus Webb",
    availableQualities: ["480p", "720p", "1080p", "4k"],
    type: "movie",
    matchScore: 95,
  },
  {
    id: "3",
    title: "The Last Festival",
    description: "A legendary music festival becomes the backdrop for intertwining stories of love, loss, and redemption as thousands gather for one final celebration.",
    genres: ["Drama", "Music", "Romance"],
    releaseYear: 2023,
    durationMinutes: 128,
    rating: 8.4,
    contentRating: "PG-13",
    posterUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800",
    backdropUrl: "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?w=1200",
    trailerUrl: "https://example.com/trailer3.mp4",
    cast: mockCast,
    director: "Aria Johnson",
    availableQualities: ["480p", "720p", "1080p"],
    type: "movie",
    matchScore: 92,
  },
  {
    id: "4",
    title: "Echoes of Tomorrow",
    description: "A group of strangers connected by a shared dream must uncover the truth behind their visions before reality itself begins to unravel.",
    genres: ["Sci-Fi", "Mystery", "Thriller"],
    releaseYear: 2024,
    durationMinutes: 135,
    rating: 8.9,
    contentRating: "PG-13",
    posterUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800",
    backdropUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200",
    trailerUrl: "https://example.com/trailer4.mp4",
    cast: mockCast,
    director: "David Park",
    availableQualities: ["480p", "720p", "1080p", "4k"],
    type: "movie",
    matchScore: 89,
  },
  {
    id: "5",
    title: "Harmony Heights",
    description: "Follow the lives of residents in a vibrant apartment complex as they navigate relationships, careers, and the pursuit of their dreams in the city that never sleeps.",
    genres: ["Comedy", "Drama"],
    releaseYear: 2024,
    durationMinutes: 45,
    rating: 8.2,
    contentRating: "TV-14",
    posterUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
    backdropUrl: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200",
    trailerUrl: "https://example.com/trailer5.mp4",
    cast: mockCast,
    director: "Lisa Martinez",
    availableQualities: ["480p", "720p", "1080p"],
    type: "series",
    seasons: 3,
    matchScore: 86,
  },
  {
    id: "6",
    title: "Pulse",
    description: "An underground DJ rises from the streets to international stardom, but fame comes with a price that threatens everything she holds dear.",
    genres: ["Drama", "Music"],
    releaseYear: 2023,
    durationMinutes: 118,
    rating: 7.9,
    contentRating: "R",
    posterUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800",
    backdropUrl: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=1200",
    trailerUrl: "https://example.com/trailer6.mp4",
    cast: mockCast,
    director: "Nina Rodriguez",
    availableQualities: ["480p", "720p", "1080p"],
    type: "movie",
    matchScore: 84,
  },
  {
    id: "7",
    title: "The Sound Within",
    description: "A deaf composer creates groundbreaking music that she's never heard, inspiring millions and challenging everything we know about art and perception.",
    genres: ["Documentary", "Music"],
    releaseYear: 2024,
    durationMinutes: 96,
    rating: 9.3,
    contentRating: "PG",
    posterUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800",
    backdropUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200",
    trailerUrl: "https://example.com/trailer7.mp4",
    cast: mockCast,
    director: "Thomas Lee",
    availableQualities: ["480p", "720p", "1080p", "4k"],
    type: "movie",
    matchScore: 97,
  },
  {
    id: "8",
    title: "Wavelength",
    description: "In a world where music is banned, a group of rebels use forbidden sounds to spark a revolution that will change society forever.",
    genres: ["Sci-Fi", "Action", "Music"],
    releaseYear: 2024,
    durationMinutes: 148,
    rating: 8.6,
    contentRating: "PG-13",
    posterUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800",
    backdropUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200",
    trailerUrl: "https://example.com/trailer8.mp4",
    cast: mockCast,
    director: "James Wright",
    availableQualities: ["480p", "720p", "1080p", "4k"],
    type: "movie",
    matchScore: 91,
  },
];

const mockProfiles: Profile[] = [
  {
    id: "1",
    userId: "user1",
    name: "Alex",
    avatarColor: "#ec4899",
    isKidProfile: false,
    pinProtected: false,
    contentRatingLimit: "R",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: "2",
    userId: "user1",
    name: "Sarah",
    avatarColor: "#f43f5e",
    isKidProfile: false,
    pinProtected: true,
    contentRatingLimit: "PG-13",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: "3",
    userId: "user1",
    name: "Kids",
    avatarColor: "#fb7185",
    isKidProfile: true,
    pinProtected: false,
    contentRatingLimit: "PG",
  },
];

export const useStore = create<StoreState>((set, get) => ({
  featuredContent: [],
  trendingContent: [],
  continueWatching: [],
  myList: [],
  downloads: [],
  genres: mockGenres,
  selectedContent: null,
  selectedProfile: mockProfiles[0],
  profiles: mockProfiles,
  searchQuery: "",
  searchResults: [],
  isSearching: false,
  currentPlaybackTime: 0,
  isPlaying: false,
  selectedQuality: "auto",

  setFeaturedContent: (content) => set({ featuredContent: content }),
  setTrendingContent: (content) => set({ trendingContent: content }),
  setContinueWatching: (history) => set({ continueWatching: history }),
  setMyList: (list) => set({ myList: list }),
  
  addToMyList: (content) => {
    const { myList } = get();
    const newItem: WatchlistItem = {
      id: `wl_${Date.now()}`,
      userId: "user1",
      profileId: get().selectedProfile?.id || "1",
      contentId: content.id,
      addedAt: new Date(),
      position: myList.length,
      content,
    };
    set({ myList: [...myList, newItem] });
  },
  
  removeFromMyList: (contentId) => {
    const { myList } = get();
    set({ myList: myList.filter((item) => item.contentId !== contentId) });
  },
  
  isInMyList: (contentId) => {
    const { myList } = get();
    return myList.some((item) => item.contentId === contentId);
  },
  
  setSelectedContent: (content) => set({ selectedContent: content }),
  setSelectedProfile: (profile) => set({ selectedProfile: profile }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  performSearch: (query) => {
    set({ isSearching: true });
    const results = mockContent.filter(
      (c) =>
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.genres.some((g) => g.toLowerCase().includes(query.toLowerCase()))
    );
    setTimeout(() => {
      set({ searchResults: results, isSearching: false });
    }, 300);
  },
  
  updatePlaybackProgress: (contentId, timeSeconds, totalSeconds) => {
    const { continueWatching } = get();
    const existingIndex = continueWatching.findIndex((h) => h.contentId === contentId);
    const content = mockContent.find((c) => c.id === contentId);
    
    const historyItem: ViewingHistory = {
      id: `vh_${contentId}`,
      userId: "user1",
      profileId: get().selectedProfile?.id || "1",
      contentId,
      watchTimeSeconds: timeSeconds,
      totalDurationSeconds: totalSeconds,
      lastWatchedAt: new Date(),
      completed: timeSeconds / totalSeconds > 0.9,
      content,
    };
    
    if (existingIndex >= 0) {
      const updated = [...continueWatching];
      updated[existingIndex] = historyItem;
      set({ continueWatching: updated, currentPlaybackTime: timeSeconds });
    } else {
      set({ continueWatching: [historyItem, ...continueWatching], currentPlaybackTime: timeSeconds });
    }
  },
  
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setSelectedQuality: (quality) => set({ selectedQuality: quality }),
  
  addDownload: (content, quality) => {
    const { downloads } = get();
    const newDownload: Download = {
      id: `dl_${Date.now()}`,
      userId: "user1",
      contentId: content.id,
      quality,
      fileSizeMb: quality === "4k" ? 8500 : quality === "1080p" ? 4200 : quality === "720p" ? 2100 : 1000,
      downloadProgress: 0,
      status: "downloading",
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      downloadedAt: new Date(),
      content,
    };
    set({ downloads: [...downloads, newDownload] });
    
    // Simulate download progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        const { downloads } = get();
        set({
          downloads: downloads.map((d) =>
            d.id === newDownload.id ? { ...d, downloadProgress: 100, status: "completed" } : d
          ),
        });
      } else {
        const { downloads } = get();
        set({
          downloads: downloads.map((d) =>
            d.id === newDownload.id ? { ...d, downloadProgress: Math.min(progress, 99) } : d
          ),
        });
      }
    }, 500);
  },
  
  removeDownload: (downloadId) => {
    const { downloads } = get();
    set({ downloads: downloads.filter((d) => d.id !== downloadId) });
  },
  
  loadInitialData: () => {
    set({
      featuredContent: mockContent.slice(0, 3),
      trendingContent: mockContent,
      continueWatching: [
        {
          id: "vh_1",
          userId: "user1",
          profileId: "1",
          contentId: "1",
          watchTimeSeconds: 3420,
          totalDurationSeconds: 8520,
          lastWatchedAt: new Date(Date.now() - 3600000),
          completed: false,
          content: mockContent[0],
        },
        {
          id: "vh_2",
          userId: "user1",
          profileId: "1",
          contentId: "5",
          watchTimeSeconds: 1800,
          totalDurationSeconds: 2700,
          lastWatchedAt: new Date(Date.now() - 86400000),
          completed: false,
          content: mockContent[4],
        },
      ],
      myList: [
        {
          id: "wl_1",
          userId: "user1",
          profileId: "1",
          contentId: "2",
          addedAt: new Date(),
          position: 0,
          content: mockContent[1],
        },
        {
          id: "wl_2",
          userId: "user1",
          profileId: "1",
          contentId: "7",
          addedAt: new Date(),
          position: 1,
          content: mockContent[6],
        },
      ],
    });
  },
}));