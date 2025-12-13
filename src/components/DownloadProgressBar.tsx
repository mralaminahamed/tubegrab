import * as React from 'react';
import { DownloadProgress, VideoInfo } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckIcon, AlertIcon, LoadingIcon, CancelIcon, XIcon } from './ui/icons';
import { cn } from '../lib/utils';

interface DownloadProgressBarProps {
  progress: DownloadProgress;
  onCancel?: () => void;
  videoInfo?: VideoInfo | null;
}

export const DownloadProgressBar: React.FC<DownloadProgressBarProps> = ({
  progress,
  onCancel,
  videoInfo,
}) => {
  const getStatusText = (status: string) => {
    switch (status) {
      case 'downloading':
        return 'Downloading...';
      case 'converting':
        return 'Converting...';
      case 'completed':
        return 'Completed';
      case 'error':
        return 'Error';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  return (
    <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center',
                progress.status === 'completed'
                  ? 'bg-green-500'
                  : progress.status === 'error'
                    ? 'bg-red-500'
                    : progress.status === 'cancelled'
                      ? 'bg-gray-500'
                      : 'bg-blue-500'
              )}
            >
              {progress.status === 'completed' ? (
                <CheckIcon className="w-5 h-5 text-white" />
              ) : progress.status === 'error' ? (
                <AlertIcon className="w-5 h-5 text-white" />
              ) : progress.status === 'cancelled' ? (
                <CancelIcon className="w-5 h-5 text-white" />
              ) : (
                <LoadingIcon className="w-5 h-5 text-white" />
              )}
            </div>
            <div>
              <CardTitle className="text-xl text-slate-900 dark:text-slate-100">
                {progress.status === 'completed'
                  ? 'Download Complete!'
                  : progress.status === 'error'
                    ? 'Download Failed'
                    : 'Downloading...'}
              </CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge
                  variant={
                    progress.status === 'completed'
                      ? 'default'
                      : progress.status === 'error'
                        ? 'destructive'
                        : 'secondary'
                  }
                  className="text-xs"
                >
                  {getStatusText(progress.status)}
                </Badge>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {Math.round(progress.progress)}% complete
                </span>
              </div>
            </div>
          </div>
          {onCancel && progress.status !== 'completed' && progress.status !== 'error' && (
            <Button
              variant="outline"
              size="sm"
              onClick={onCancel}
              className="hover:bg-red-50 hover:border-red-200"
            >
              <XIcon className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Bar */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Progress</span>
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {Math.round(progress.progress)}%
            </span>
          </div>
          <div className="relative">
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
              <div
                className={cn(
                  'h-full transition-all duration-300',
                  progress.status === 'completed'
                    ? 'bg-green-500'
                    : progress.status === 'error'
                      ? 'bg-red-500'
                      : 'bg-blue-500'
                )}
                style={{ width: `${progress.progress}%` }}
              />
            </div>
            {progress.status === 'downloading' && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse rounded-full h-3" />
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 text-center">
            <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
              Progress
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {Math.round(progress.progress)}%
            </div>
          </div>
          {progress.speed && (
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 text-center">
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
                Speed
              </div>
              <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {progress.speed}
              </div>
            </div>
          )}
          {progress.eta && (
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 text-center">
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
                ETA
              </div>
              <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {progress.eta}
              </div>
            </div>
          )}
        </div>

        {/* Video Info */}
        {videoInfo && (
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-700/50 dark:to-blue-900/20 rounded-lg p-4 border border-slate-200 dark:border-slate-600">
            <div className="flex items-center gap-3">
              <img
                src={videoInfo.thumbnail}
                alt={videoInfo.title}
                className="w-12 h-9 object-cover rounded"
              />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {videoInfo.title}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  by {videoInfo.uploader}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {progress.error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertIcon className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-semibold text-red-900 dark:text-red-200 mb-1">
                  Download Error
                </div>
                <div className="text-sm text-red-800 dark:text-red-300">{progress.error}</div>
              </div>
            </div>
          </div>
        )}

        {/* Success Message */}
        {progress.status === 'completed' && (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckIcon className="w-6 h-6 text-green-600" />
              <div>
                <div className="font-semibold text-green-900 dark:text-green-200">
                  Download Complete!
                </div>
                <div className="text-sm text-green-800 dark:text-green-300">
                  Your video has been saved successfully.
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
