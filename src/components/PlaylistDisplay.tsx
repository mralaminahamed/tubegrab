import React, { useState } from 'react';
import { PlaylistInfo, PlaylistVideo } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import {
  PlayIcon,
  UserIcon,
  ClockIcon,
  CheckCircleIcon,
  EyeIcon,
  CalendarIcon,
  DownloadIcon,
} from './ui/icons';
import { cn } from '../lib/utils';

interface PlaylistDisplayProps {
  playlistInfo: PlaylistInfo;
  onVideoSelect: (video: PlaylistVideo) => void;
  onDownloadAll: (playlistUrl: string) => void;
  onDownloadSelected: (videoUrls: string[]) => void;
  selectedVideoIds: string[];
}

export const PlaylistDisplay: React.FC<PlaylistDisplayProps> = ({
  playlistInfo,
  onVideoSelect,
  onDownloadAll,
  onDownloadSelected,
  selectedVideoIds,
}) => {
  const [selectedVideos, setSelectedVideos] = useState<string[]>(selectedVideoIds);

  const handleVideoToggle = (videoId: string) => {
    setSelectedVideos(prev =>
      prev.includes(videoId) ? prev.filter(id => id !== videoId) : [...prev, videoId]
    );
  };

  const handleDownloadSelected = () => {
    if (selectedVideos.length === 1) {
      // Single video selection - download as individual video
      const selectedVideo = playlistInfo.videos.find(v => v.id === selectedVideos[0]);
      if (selectedVideo) {
        onVideoSelect(selectedVideo);
      }
    } else if (selectedVideos.length > 1) {
      // Multiple video selection - download selected videos
      const selectedUrls = playlistInfo.videos
        .filter(v => selectedVideos.includes(v.id))
        .map(v => v.url);
      onDownloadSelected(selectedUrls);
    }
  };

  const handleSelectAll = () => {
    if (selectedVideos.length === playlistInfo.videos.length) {
      setSelectedVideos([]);
    } else {
      setSelectedVideos(playlistInfo.videos.map(v => v.id));
    }
  };

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              {playlistInfo.title}
            </CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-400 text-base mb-4">
              {playlistInfo.description || 'YouTube Playlist'}
            </CardDescription>
            <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <UserIcon className="w-4 h-4" />
                {playlistInfo.uploader}
              </div>
              <div className="flex items-center gap-1">
                <PlayIcon className="w-4 h-4" />
                {playlistInfo.video_count} videos
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">
              Select videos to download:
            </h4>
            <Button onClick={handleSelectAll} variant="outline" size="sm" className="text-xs">
              {selectedVideos.length === playlistInfo.videos.length ? 'Deselect All' : 'Select All'}
            </Button>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-hide">
            {playlistInfo.videos.map((video, index) => (
              <div
                key={video.id}
                className={cn(
                  'flex gap-3 p-4 rounded-lg border transition-all cursor-pointer',
                  selectedVideos.includes(video.id)
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 shadow-sm'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 hover:shadow-sm'
                )}
                onClick={() => handleVideoToggle(video.id)}
              >
                <Checkbox
                  checked={selectedVideos.includes(video.id)}
                  onChange={() => handleVideoToggle(video.id)}
                  className="flex-shrink-0"
                />

                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-20 h-14 object-cover rounded-md flex-shrink-0 shadow-sm"
                  onError={e => {
                    // Fallback to hqdefault if maxresdefault fails
                    const img = e.target as HTMLImageElement;
                    if (img.src.includes('maxresdefault')) {
                      img.src = video.thumbnail.replace('maxresdefault.jpg', 'hqdefault.jpg');
                    } else if (img.src.includes('hqdefault')) {
                      img.src = video.thumbnail.replace('hqdefault.jpg', 'mqdefault.jpg');
                    } else if (img.src.includes('mqdefault')) {
                      img.src = video.thumbnail.replace('mqdefault.jpg', 'default.jpg');
                    }
                    // If all fallbacks fail, hide the image
                    img.style.display = 'none';
                  }}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      #{index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-slate-900 dark:text-slate-100 truncate leading-tight">
                        {video.title}
                      </h5>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                        {video.description || 'No description available'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1">
                      <UserIcon className="w-3 h-3" />
                      <span className="truncate max-w-24">{video.uploader}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ClockIcon className="w-3 h-3" />
                      {formatDuration(video.duration)}
                    </div>
                    {video.view_count && (
                      <div className="flex items-center gap-1">
                        <EyeIcon className="w-3 h-3" />
                        {video.view_count.toLocaleString()}
                      </div>
                    )}
                    {video.upload_date && (
                      <div className="flex items-center gap-1">
                        <CalendarIcon className="w-3 h-3" />
                        {new Date(video.upload_date).toLocaleDateString()}
                      </div>
                    )}
                  </div>

                  {/* Quality badges */}
                  <div className="flex gap-1 mt-2">
                    <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                      HD
                    </Badge>
                    <Badge variant="outline" className="text-xs px-1.5 py-0.5">
                      MP4
                    </Badge>
                  </div>
                </div>

                {selectedVideos.includes(video.id) && (
                  <CheckCircleIcon className="w-5 h-5 text-blue-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-3 pt-6 border-t border-slate-200 dark:border-slate-700">
          <Button
            onClick={() =>
              onDownloadAll(`https://www.youtube.com/playlist?list=${playlistInfo.id}`)
            }
            variant="default"
            size="default"
            className="px-6 py-2.5 font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 shadow-sm hover:shadow-md transition-all duration-150 focus:ring-2 focus:ring-slate-400 focus:ring-offset-1 dark:focus:ring-offset-slate-800"
          >
            <DownloadIcon className="w-4 h-4 mr-2" />
            Download All Videos
            <span className="ml-2 text-sm text-slate-600 dark:text-slate-400">
              ({playlistInfo.video_count})
            </span>
          </Button>

          <Button
            onClick={handleDownloadSelected}
            disabled={selectedVideos.length === 0}
            variant="default"
            size="default"
            className="px-6 py-2.5 font-medium bg-slate-100 hover:bg-slate-200 disabled:bg-slate-50 disabled:text-slate-400 dark:bg-slate-700 dark:hover:bg-slate-600 disabled:dark:bg-slate-800 disabled:dark:text-slate-500 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 disabled:border-slate-200 disabled:dark:border-slate-700 shadow-sm hover:shadow-md disabled:shadow-none transition-all duration-150 focus:ring-2 focus:ring-slate-400 focus:ring-offset-1 dark:focus:ring-offset-slate-800 disabled:focus:ring-0"
          >
            <DownloadIcon className="w-4 h-4 mr-2" />
            Download Selected
            {selectedVideos.length > 0 && (
              <span className="ml-2 text-sm text-slate-600 dark:text-slate-400">
                ({selectedVideos.length})
              </span>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
