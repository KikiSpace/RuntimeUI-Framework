/**
 * VideoCard Component - AI Modifiable
 * Users can customize the appearance of video cards
 */

import React from 'react';
import { AIModifiable } from '../runtime-ui-browser';
import type { YouTubeVideo } from '../types';

interface VideoCardProps {
  video: YouTubeVideo;
  onClick?: (video: YouTubeVideo) => void;
}

/**
 * @AIModifiable - This component can be fully customized by AI
 * Examples:
 * - "Make video cards bigger"
 * - "Add a blue border to cards"
 * - "Use dark theme for cards"
 */
@AIModifiable({
  maxSize: 300,
  dataAccess: {
    canReadData: true,
    canWriteData: false,
  },
})
export class VideoCard extends React.Component<VideoCardProps> {
  handleClick = () => {
    const { video, onClick } = this.props;
    if (onClick) {
      onClick(video);
    } else {
      // Open video in new tab
      window.open(`https://www.youtube.com/watch?v=${video.id}`, '_blank');
    }
  };

  render() {
    const { video } = this.props;

    return (
      <div
        className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
        onClick={this.handleClick}
      >
        <div className="relative">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-48 object-cover"
          />
          {video.duration && (
            <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
              {video.duration}
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-gray-900">
            {video.title}
          </h3>

          <p className="text-sm text-gray-600 mb-2">{video.channelTitle}</p>

          {video.viewCount && (
            <p className="text-xs text-gray-500">{video.viewCount} views</p>
          )}

          <p className="text-sm text-gray-500 mt-2 line-clamp-2">
            {video.description}
          </p>
        </div>
      </div>
    );
  }
}
