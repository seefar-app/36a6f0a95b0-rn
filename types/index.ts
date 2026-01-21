export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar: string;
  subscriptionTier: "free" | "basic" | "premium" | "premium_plus";
  createdAt: Date;
  updatedAt: Date;
  preferences: UserPreferences;
}

export interface UserPreferences {
  autoplayEnabled: boolean;
  downloadQuality: "480p" | "720p" | "1080p" | "4k";
  streamingQuality: "auto" | "480p" | "720p" | "1080p" | "4k";
  dataSaverMode: boolean;
  notifications: boolean;
  language: string;
}

export interface Profile {
  id: string;
  userId: string;
  name: string;
  avatarColor: string;
  isKidProfile: boolean;
  pinProtected: boolean;
  contentRatingLimit: ContentRating;
  avatar?: string;
}

export type ContentRating = "G" | "PG" | "PG-13" | "R" | "NC-17" | "TV-Y" | "TV-Y7" | "TV-G" | "TV-PG" | "TV-14" | "TV-MA";

export interface Content {
  id: string;
  title: string;
  description: string;
  genres: string[];
  releaseYear: number;
  durationMinutes: number;
  rating: number;
  contentRating: ContentRating;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  cast: CastMember[];
  director: string;
  availableQualities: ("480p" | "720p" | "1080p" | "4k")[];
  type: "movie" | "series";
  seasons?: number;
  episodes?: Episode[];
  matchScore?: number;
}

export interface CastMember {
  id: string;
  name: string;
  character: string;
  photoUrl: string;
}

export interface Episode {
  id: string;
  seriesId: string;
  seasonNumber: number;
  episodeNumber: number;
  title: string;
  description: string;
  durationMinutes: number;
  airDate: string;
  thumbnailUrl: string;
}

export interface ViewingHistory {
  id: string;
  userId: string;
  profileId: string;
  contentId: string;
  episodeId?: string;
  watchTimeSeconds: number;
  totalDurationSeconds: number;
  lastWatchedAt: Date;
  completed: boolean;
  content?: Content;
}

export interface WatchlistItem {
  id: string;
  userId: string;
  profileId: string;
  contentId: string;
  addedAt: Date;
  position: number;
  content?: Content;
}

export interface Download {
  id: string;
  userId: string;
  contentId: string;
  quality: "480p" | "720p" | "1080p" | "4k";
  fileSizeMb: number;
  downloadProgress: number;
  status: "pending" | "downloading" | "completed" | "failed" | "expired";
  expiresAt: Date;
  downloadedAt: Date;
  content?: Content;
}

export interface Subscription {
  id: string;
  userId: string;
  tier: "free" | "basic" | "premium" | "premium_plus";
  status: "active" | "cancelled" | "expired" | "paused";
  startDate: Date;
  endDate: Date;
  paymentMethod: PaymentMethod;
  autoRenew: boolean;
  priceMonthly: number;
}

export interface PaymentMethod {
  id: string;
  type: "card" | "paypal" | "apple_pay" | "google_pay";
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
}

export interface Recommendation {
  id: string;
  userId: string;
  contentId: string;
  score: number;
  reason: string;
  generatedAt: Date;
  content?: Content;
}

export interface Genre {
  id: string;
  name: string;
  icon: string;
}