import React, { useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ClockIcon, DownloadIcon, FolderIcon, XIcon } from './ui/icons';

interface DownloadHistoryItem {
  id: string;
  title: string;
  url: string;
  timestamp: Date;
  status: 'completed' | 'failed' | 'cancelled';
}

interface SidebarProps {
  downloadHistory: DownloadHistoryItem[];
  onHistoryItemClick?: (item: DownloadHistoryItem) => void;
  onClearHistory?: () => void;
  onOpenDownloadsFolder?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  downloadHistory,
  onHistoryItemClick,
  onClearHistory,
  onOpenDownloadsFolder,
}) => {
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(true);

  const completedCount = downloadHistory.filter(item => item.status === 'completed').length;
  const failedCount = downloadHistory.filter(item => item.status === 'failed').length;
  const cancelledCount = downloadHistory.filter(item => item.status === 'cancelled').length;

  return (
    <div className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
      {/* Downloads Section */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <DownloadIcon className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            Downloads
          </h3>
          <div className="flex items-center gap-1">
            <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
              {downloadHistory.length}
            </Badge>
          </div>
        </div>
      </div>

      {/* History Section */}
      <div className="flex-1 flex flex-col">
        <div
          className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50"
          onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}
        >
          <div className="flex items-center gap-2">
            <ClockIcon className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            <span className="font-medium text-slate-900 dark:text-slate-100">History</span>
          </div>
          <div className="flex items-center gap-2">
            {isHistoryExpanded ? (
              <svg
                className="w-4 h-4 text-slate-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4 text-slate-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            )}
          </div>
        </div>

        {isHistoryExpanded && (
          <div className="flex-1 overflow-y-auto scrollbar-hide">
            {/* Status Summary */}
            <div className="p-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/30">
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="text-center">
                  <div className="font-medium text-green-600 dark:text-green-400">
                    {completedCount}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">Done</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-red-600 dark:text-red-400">{failedCount}</div>
                  <div className="text-slate-500 dark:text-slate-400">Failed</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-orange-600 dark:text-orange-400">
                    {cancelledCount}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">Cancelled</div>
                </div>
              </div>
            </div>

            {/* History Items */}
            <div className="p-2">
              {downloadHistory.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-3">
                    <ClockIcon className="w-6 h-6 text-slate-400 dark:text-slate-500" />
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">No downloads yet</p>
                  <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">
                    Downloads will appear here
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  {downloadHistory.map(item => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-2 rounded-md bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                      onClick={() => onHistoryItemClick?.(item)}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate text-slate-900 dark:text-slate-100">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.timestamp.toLocaleDateString()} at{' '}
                          {item.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      <Badge
                        variant={
                          item.status === 'completed'
                            ? 'default'
                            : item.status === 'failed'
                              ? 'destructive'
                              : 'secondary'
                        }
                        className="ml-2 text-xs"
                      >
                        {item.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="space-y-2">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start h-8 px-3"
            onClick={onOpenDownloadsFolder}
          >
            <FolderIcon className="w-4 h-4 mr-2" />
            Open Downloads
          </Button>
          {downloadHistory.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start h-8 px-3 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
              onClick={onClearHistory}
            >
              <XIcon className="w-4 h-4 mr-2" />
              Clear History
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
