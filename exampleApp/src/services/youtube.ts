/**
 * YouTube API Service
 */

import axios from 'axios';
import type { YouTubeVideo, SearchResult } from '../types';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const API_BASE_URL = 'https://www.googleapis.com/youtube/v3';

/**
 * Mock data for when API key is not available
 */
const MOCK_VIDEOS: YouTubeVideo[] = [
  {
    id: '1',
    title: 'React Tutorial for Beginners',
    description: 'Learn React from scratch in this comprehensive tutorial',
    thumbnail: 'https://via.placeholder.com/320x180/ff6b6b/ffffff?text=React+Tutorial',
    channelTitle: 'Code Academy',
    publishedAt: '2024-01-15',
    viewCount: '1.2M',
    duration: '45:30',
  },
  {
    id: '2',
    title: 'TypeScript Advanced Patterns',
    description: 'Master advanced TypeScript patterns and best practices',
    thumbnail: 'https://via.placeholder.com/320x180/4ecdc4/ffffff?text=TypeScript',
    channelTitle: 'Dev Masters',
    publishedAt: '2024-01-10',
    viewCount: '850K',
    duration: '32:15',
  },
  {
    id: '3',
    title: 'Building Modern Web Apps',
    description: 'A complete guide to building modern web applications',
    thumbnail: 'https://via.placeholder.com/320x180/45b7d1/ffffff?text=Web+Apps',
    channelTitle: 'Web Dev Pro',
    publishedAt: '2024-01-05',
    viewCount: '2.1M',
    duration: '1:15:45',
  },
  {
    id: '4',
    title: 'CSS Grid and Flexbox Masterclass',
    description: 'Master CSS layouts with Grid and Flexbox',
    thumbnail: 'https://via.placeholder.com/320x180/96ceb4/ffffff?text=CSS+Layout',
    channelTitle: 'Design Experts',
    publishedAt: '2024-01-01',
    viewCount: '650K',
    duration: '28:20',
  },
  {
    id: '5',
    title: 'JavaScript ES2024 Features',
    description: 'Explore the latest JavaScript features and updates',
    thumbnail: 'https://via.placeholder.com/320x180/ffeaa7/333333?text=JavaScript',
    channelTitle: 'JS Weekly',
    publishedAt: '2023-12-28',
    viewCount: '1.5M',
    duration: '38:50',
  },
  {
    id: '6',
    title: 'Node.js Backend Development',
    description: 'Build scalable backends with Node.js and Express',
    thumbnail: 'https://via.placeholder.com/320x180/74b9ff/ffffff?text=Node.js',
    channelTitle: 'Backend Guru',
    publishedAt: '2023-12-20',
    viewCount: '920K',
    duration: '52:10',
  },
];

/**
 * Search YouTube videos
 */
export async function searchYouTube(query: string): Promise<SearchResult> {
  // If no API key, return mock data
  if (!API_KEY || API_KEY === 'your_youtube_api_key_here') {
    console.log('Using mock data (no YouTube API key)');
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate delay

    // Filter mock videos based on query
    const filteredVideos = query
      ? MOCK_VIDEOS.filter(
          (v) =>
            v.title.toLowerCase().includes(query.toLowerCase()) ||
            v.description.toLowerCase().includes(query.toLowerCase())
        )
      : MOCK_VIDEOS;

    return {
      videos: filteredVideos,
      totalResults: filteredVideos.length,
    };
  }

  try {
    const response = await axios.get(`${API_BASE_URL}/search`, {
      params: {
        key: API_KEY,
        q: query,
        part: 'snippet',
        type: 'video',
        maxResults: 12,
      },
    });

    const videos: YouTubeVideo[] = response.data.items.map((item: any) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.medium.url,
      channelTitle: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt,
    }));

    return {
      videos,
      totalResults: response.data.pageInfo.totalResults,
      nextPageToken: response.data.nextPageToken,
    };
  } catch (error) {
    console.error('YouTube API error:', error);
    // Fallback to mock data on error
    return {
      videos: MOCK_VIDEOS,
      totalResults: MOCK_VIDEOS.length,
    };
  }
}

/**
 * Get trending videos
 */
export async function getTrendingVideos(): Promise<SearchResult> {
  return searchYouTube('trending');
}
