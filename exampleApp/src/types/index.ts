/**
 * Type definitions for YouTube Search App
 */

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  channelTitle: string;
  publishedAt: string;
  viewCount?: string;
  duration?: string;
}

export interface SearchResult {
  videos: YouTubeVideo[];
  totalResults: number;
  nextPageToken?: string;
}

export interface UIModificationRequest {
  userQuery: string;
  timestamp: number;
}

export interface UIModificationResult {
  success: boolean;
  message: string;
  errors?: string[];
  warnings?: string[];
}
