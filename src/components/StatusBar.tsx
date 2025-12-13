import React from 'react';
import { DownloadProgress } from '../types';
import { AppSettings } from '../types';
import { FolderIcon, DownloadIcon } from './ui/icons';

interface StatusBarProps {
  downloadProgress: DownloadProgress | null;
  settings: AppSettings;
  downloadHistoryCount: number;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  downloadProgress,
  settings,
  downloadHistoryCount,
}) => {
  const formatSpeed = (speed?: string) => {
    if (!speed) return '';
    const speedNum = parseFloat(speed);
    if (isNaN(speedNum)) return speed;
    if (speedNum >= 1024 * 1024) {
      return `${(speedNum / (1024 * 1024)).toFixed(1)} MB/s`;
    } else if (speedNum >= 1024) {
      return `${(speedNum / 1024).toFixed(1)} KB/s`;
    }
    return `${speedNum} B/s`;
  };

  const formatTime = (seconds?: string) => {
    if (!seconds) return '';
    const secondsNum = parseFloat(seconds);
    if (isNaN(secondsNum)) return seconds;
    if (secondsNum < 60) {
      return `${Math.round(secondsNum)}s`;
    } else if (secondsNum < 3600) {
      return `${Math.floor(secondsNum / 60)}m ${Math.round(secondsNum % 60)}s`;
    }
    return `${Math.floor(secondsNum / 3600)}h ${Math.floor((secondsNum % 3600) / 60)}m`;
  };

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <span className="font-medium">
            {downloadProgress ? (
              <>
                <DownloadIcon className="w-3 h-3 inline mr-1" />
                {downloadProgress.status === 'downloading' && 'Downloading'}
                {downloadProgress.status === 'completed' && 'Completed'}
                {downloadProgress.status === 'error' && 'Error'}
                {downloadProgress.status === 'cancelled' && 'Cancelled'}
              </>
            ) : (
              'Ready'
            )}
          </span>
          {downloadProgress?.progress !== undefined && (
            <span className="text-blue-600 dark:text-blue-400">{downloadProgress.progress}%</span>
          )}
        </div>

        {downloadProgress?.speed && (
          <div className="flex items-center space-x-1">
            <span>Speed:</span>
            <span className="font-mono">{formatSpeed(downloadProgress.speed)}</span>
          </div>
        )}

        {downloadProgress?.eta && (
          <div className="flex items-center space-x-1">
            <span>ETA:</span>
            <span className="font-mono">{formatTime(downloadProgress.eta)}</span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-1">
          <FolderIcon className="w-3 h-3" />
          <span className="truncate max-w-48" title={settings.downloadPath}>
            {settings.downloadPath.split('/').pop() || settings.downloadPath}
          </span>
        </div>

        <div className="flex items-center space-x-1">
          <span>History:</span>
          <span className="font-medium">{downloadHistoryCount}</span>
        </div>

        <div className="flex items-center space-x-1">
          <span>Quality:</span>
          <span className="font-medium capitalize">{settings.preferredQuality}</span>
        </div>
      </div>
    </div>
  );
};
