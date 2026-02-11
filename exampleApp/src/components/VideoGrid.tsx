/**
 * VideoGrid Component - AI Modifiable
 * Users can customize the grid layout
 */

import React from 'react';
import { AIModifiable } from '../runtime-ui';
import { VideoCard } from './VideoCard';
import type { YouTubeVideo } from '../types';

interface VideoGridProps {
  videos: YouTubeVideo[];
  onVideoClick?: (video: YouTubeVideo) => void;
  gridClassName?: string; // Dynamic grid class from AI
}

/**
 * @AIModifiable - Grid layout can be customized
 * Examples:
 * - "Show videos in 4 columns"
 * - "Use 2 column layout"
 * - "Make grid more compact"
 */
@AIModifiable({
  maxSize: 400,
  dataAccess: {
    canReadData: true,
    canWriteData: false,
  },
})
export class VideoGrid extends React.Component<VideoGridProps> {
  render() {
    const { videos, onVideoClick, gridClassName } = this.props;

    if (videos.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No videos found. Try a different search!</p>
        </div>
      );
    }

    // Use dynamic grid class if provided by AI, otherwise use default
    const gridClass = gridClassName || 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6';

    return (
      <div className={gridClass}>
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} onClick={onVideoClick} />
        ))}
      </div>
    );
  }
}
