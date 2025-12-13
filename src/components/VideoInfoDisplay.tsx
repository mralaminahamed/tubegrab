import * as React from 'react';
import { useState } from 'react';
import { VideoInfo, VideoFormat } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { formatDuration, formatFileSize } from '../utils/helpers';
import { cn } from '../lib/utils';
import { TargetIcon, AudioIcon, MonitorIcon } from '../components/ui/icons';
import { UserIcon, EyeIcon, CheckIcon } from './ui/icons';
import { Separator } from './ui/separator';

interface VideoInfoDisplayProps {
  videoInfo: VideoInfo;
  selectedFormat: string | null;
  onFormatSelect: (formatId: string) => void;
  onDownload: () => void;
  isDownloading?: boolean;
  downloadPath: string;
}

export const VideoInfoDisplay: React.FC<VideoInfoDisplayProps> = ({
  videoInfo,
  selectedFormat,
  onFormatSelect,
  onDownload,
  isDownloading = false,
  downloadPath,
}) => {
  const [qualityFilter, setQualityFilter] = useState<string>('all');

  const formatVideoQuality = (format: VideoFormat): string => {
    if (format.resolution && format.fps) {
      return `${format.resolution} ${format.fps}fps`;
    }
    return format.format_note || format.quality;
  };

  const qualityPresets = ['all', '4K', '1080p', '720p', '480p', 'SD', 'audio'];

  const filteredFormats = videoInfo.formats.filter(format => {
    if (qualityFilter === 'audio') return format.vcodec === 'none';
    if (qualityFilter === '4K')
      return format.resolution?.includes('2160') || format.quality.includes('2160');
    if (qualityFilter === '1080p')
      return format.resolution?.includes('1920') || format.quality.includes('1080');
    if (qualityFilter === '720p')
      return format.resolution?.includes('1280') || format.quality.includes('720');
    if (qualityFilter === '480p')
      return format.resolution?.includes('854') || format.quality.includes('480');
    if (qualityFilter === 'SD')
      return (
        format.resolution &&
        !format.resolution.includes('1920') &&
        !format.resolution.includes('1280') &&
        !format.resolution.includes('854')
      );
    return true;
  });

  return (
    <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex gap-6">
          <div className="relative flex-shrink-0">
            <img
              src={videoInfo.thumbnail}
              alt={videoInfo.title}
              className="w-40 h-30 object-cover rounded-xl shadow-lg"
            />
            <Badge className="absolute bottom-3 right-3 bg-black/80 text-white border-0 text-xs px-2 py-1">
              {formatDuration(videoInfo.duration)}
            </Badge>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
          </div>

          <div className="flex-1 min-w-0">
            <CardTitle className="text-2xl font-bold mb-3 line-clamp-2 text-slate-900 dark:text-slate-100">
              {videoInfo.title}
            </CardTitle>

            <div className="flex flex-wrap gap-6 text-sm mb-4">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
                  <UserIcon className="w-4 h-4" />
                </div>
                <span className="font-medium">{videoInfo.uploader}</span>
              </div>

              {videoInfo.view_count && (
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
                    <EyeIcon className="w-4 h-4" />
                  </div>
                  <span>{videoInfo.view_count.toLocaleString()} views</span>
                </div>
              )}
            </div>

            {videoInfo.description && (
              <CardDescription className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {videoInfo.description.length > 200
                  ? `${videoInfo.description.substring(0, 200)}...`
                  : videoInfo.description}
              </CardDescription>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-6">
          <Separator className="my-6" />
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
              <TargetIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Choose Quality
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Select your preferred format and quality
              </p>
            </div>
          </div>

          {/* Quality Presets */}
          <div className="flex flex-wrap gap-3 mb-6">
            {qualityPresets.map(preset => (
              <Button
                key={preset}
                variant={qualityFilter === preset ? 'default' : 'outline'}
                size="sm"
                onClick={() => setQualityFilter(preset)}
                className={cn(
                  'transition-all',
                  qualityFilter === preset
                    ? 'bg-blue-600 hover:bg-blue-700 shadow-md'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-700'
                )}
              >
                {preset === 'all' ? (
                  <>
                    <TargetIcon className="w-4 h-4 mr-1" />
                    All
                  </>
                ) : preset === 'audio' ? (
                  <>
                    <AudioIcon className="w-4 h-4 mr-1" />
                    Audio
                  </>
                ) : (
                  <>
                    <MonitorIcon className="w-4 h-4 mr-1" />
                    {preset}
                  </>
                )}
              </Button>
            ))}
          </div>

          {/* Format List */}
          <div className="space-y-3">
            {filteredFormats.slice(0, 8).map(format => (
              <div
                key={format.format_id}
                className={cn(
                  'p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-md',
                  selectedFormat === format.format_id
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 ring-2 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                )}
                onClick={() => onFormatSelect(format.format_id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors',
                        selectedFormat === format.format_id
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-slate-300 dark:border-slate-600'
                      )}
                    >
                      {selectedFormat === format.format_id && (
                        <CheckIcon className="w-4 h-4 text-white" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {format.vcodec === 'none' ? (
                            <>
                              <AudioIcon className="w-4 h-4 inline mr-1" />
                              Audio Only
                            </>
                          ) : (
                            <>
                              <MonitorIcon className="w-4 h-4 inline mr-1" />
                              {formatVideoQuality(format)}
                            </>
                          )}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          .{format.ext.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {format.vcodec !== 'none' ? `${format.vcodec.toUpperCase()}` : 'MP3'}
                        {format.acodec !== 'none' && format.vcodec !== 'none' && (
                          <> • {format.acodec.toUpperCase()}</>
                        )}
                        {format.fps && <> • {format.fps}fps</>}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <Badge variant="secondary" className="font-semibold">
                      {format.filesize ? formatFileSize(format.filesize) : 'Unknown size'}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredFormats.length > 8 && (
            <div className="text-center mt-6">
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">
                Showing top 8 formats • {filteredFormats.length - 8} more available
              </p>
              <Button variant="outline" size="sm">
                Show All Formats
              </Button>
            </div>
          )}

          {/* Download Section */}
          <Separator className="my-8" />
          <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  Download Location
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{downloadPath}</p>
              </div>
            </div>

            <div className="flex justify-center">
              <Button
                onClick={onDownload}
                disabled={!selectedFormat || isDownloading}
                size="lg"
                className="px-12 py-4 text-lg font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 disabled:bg-slate-50 disabled:text-slate-400 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 disabled:border-slate-200 disabled:dark:border-slate-700 shadow-sm hover:shadow-md disabled:shadow-none transition-all duration-150 focus:ring-2 focus:ring-slate-400 focus:ring-offset-1 dark:focus:ring-offset-slate-800 disabled:focus:ring-0"
              >
                {isDownloading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                    Downloading...
                  </>
                ) : (
                  <>
                    <CheckIcon className="w-5 h-5 mr-3" />
                    Start Download
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
