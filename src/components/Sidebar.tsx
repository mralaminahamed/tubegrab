import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import {
  ClockIcon,
  DownloadIcon,
  FolderIcon,
  XIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from './ui/icons';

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
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const saved = localStorage.getItem('sidebarWidth');
    return saved ? parseInt(saved, 10) : 288; // Default 288px (w-72)
  });
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const completedCount = downloadHistory.filter(item => item.status === 'completed').length;
  const failedCount = downloadHistory.filter(item => item.status === 'failed').length;
  const cancelledCount = downloadHistory.filter(item => item.status === 'cancelled').length;

  // Save sidebar width to localStorage
  useEffect(() => {
    localStorage.setItem('sidebarWidth', sidebarWidth.toString());
  }, [sidebarWidth]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsResizing(true);
    e.preventDefault();
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing) return;

      const newWidth = e.clientX;
      // Constrain width between 200px and 500px
      const constrainedWidth = Math.max(200, Math.min(500, newWidth));
      setSidebarWidth(constrainedWidth);
    },
    [isResizing]
  );

  const handleMouseUp = () => {
    setIsResizing(false);
  };

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isResizing, handleMouseMove]);

  return (
    <>
      <div
        ref={sidebarRef}
        className="bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col relative"
        style={{ width: sidebarWidth }}
      >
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
                <ChevronDownIcon className="w-4 h-4 text-slate-500" />
              ) : (
                <ChevronRightIcon className="w-4 h-4 text-slate-500" />
              )}
            </div>
          </div>

          {isHistoryExpanded && (
            <ScrollArea className="flex-1">
              {/* Status Summary */}
              <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/30">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-slate-600 dark:text-slate-400">Done:</span>
                    <span className="font-medium text-green-600 dark:text-green-400">
                      {completedCount}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-slate-600 dark:text-slate-400">Failed:</span>
                    <span className="font-medium text-red-600 dark:text-red-400">
                      {failedCount}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-slate-600 dark:text-slate-400">Cancelled:</span>
                    <span className="font-medium text-orange-600 dark:text-orange-400">
                      {cancelledCount}
                    </span>
                  </div>
                </div>
              </div>

              {/* History Items */}
              <div className="p-2">
                {downloadHistory.length === 0 ? (
                  <div className="text-center py-12 px-4">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ClockIcon className="w-6 h-6 text-slate-400 dark:text-slate-500" />
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-2">
                      No downloads yet
                    </p>
                    <p className="text-slate-400 dark:text-slate-500 text-xs leading-relaxed">
                      Your download history will appear here once you start downloading videos
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {downloadHistory.map(item => (
                      <div
                        key={item.id}
                        className="flex items-start gap-3 p-3 rounded-md bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                        onClick={() => onHistoryItemClick?.(item)}
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium line-clamp-2 text-slate-900 dark:text-slate-100 leading-tight">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            {item.timestamp.toLocaleDateString()}{' '}
                            {item.timestamp.toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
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
                          className="shrink-0 text-xs mt-0.5"
                        >
                          {item.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </ScrollArea>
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

      {/* Resize Handle */}
      <div
        className="absolute top-0 right-0 w-1 h-full bg-slate-200 dark:bg-slate-700 hover:bg-blue-400 dark:hover:bg-blue-500 cursor-col-resize transition-colors z-10"
        onMouseDown={handleMouseDown}
      />
    </>
  );
};
