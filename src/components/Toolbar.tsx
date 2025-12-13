import React from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { Button } from './ui/button';
import { Settings } from './Settings';
import { AppSettings } from '../types';
import { DownloadIcon, FolderIcon } from './ui/icons';

interface ToolbarProps {
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
  onNewDownload?: () => void;
  onOpenFolder?: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  settings,
  onSettingsChange,
  onNewDownload,
  onOpenFolder,
}) => {
  const appWindow = getCurrentWindow();
  const isMacOS = navigator.platform.toUpperCase().indexOf('MAC') >= 0;

  const handleMinimize = async () => {
    await appWindow.minimize();
  };

  const handleMaximize = async () => {
    await appWindow.toggleMaximize();
  };

  const handleClose = async () => {
    await appWindow.close();
  };

  const renderWindowControls = () => {
    if (isMacOS) {
      // macOS: Traffic lights on the left with native symbols
      return (
        <div className="flex items-center h-full mr-auto px-3 gap-2">
          <button
            className="window-control-button macos-style"
            title="Close"
            onClick={handleClose}
            aria-label="Close window"
          >
            <span className="macos-icon">×</span>
          </button>
          <button
            className="window-control-button macos-style"
            title="Minimize"
            onClick={handleMinimize}
            aria-label="Minimize window"
          >
            <span className="macos-icon">−</span>
          </button>
          <button
            className="window-control-button macos-style"
            title="Maximize"
            onClick={handleMaximize}
            aria-label="Maximize window"
          >
            <span className="macos-icon">+</span>
          </button>
        </div>
      );
    } else {
      // Windows/Linux: Controls on the right (minimize, maximize, close)
      return (
        <div className="flex items-center h-full ml-auto px-3 gap-1">
          <button
            className="window-control-button windows-style minimize-button"
            title="Minimize"
            onClick={handleMinimize}
            aria-label="Minimize window"
          >
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
          <button
            className="window-control-button windows-style maximize-button"
            title="Maximize"
            onClick={handleMaximize}
            aria-label="Maximize window"
          >
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            </svg>
          </button>
          <button
            className="window-control-button windows-style close-button"
            title="Close"
            onClick={handleClose}
            aria-label="Close window"
          >
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      );
    }
  };

  return (
    <div className="h-10 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex fixed top-0 left-0 right-0 z-50 select-none">
      {isMacOS && renderWindowControls()}

      <div data-tauri-drag-region className="flex-1 flex items-center justify-between px-4 h-full">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 transition-colors duration-150"
            onClick={onOpenFolder}
            title="Open Downloads Folder"
            aria-label="Open Downloads Folder"
          >
            <FolderIcon className="w-4 h-4" />
          </Button>

          <div className="h-4 w-px bg-slate-300 dark:bg-slate-600" />

          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-3 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors duration-150"
            onClick={onNewDownload}
            title="New Download"
            aria-label="Start New Download"
          >
            <DownloadIcon className="w-4 h-4 mr-2" />
            New Download
          </Button>
        </div>

        <div className="flex items-center">
          <Settings settings={settings} onSettingsChange={onSettingsChange} />
        </div>
      </div>

      {!isMacOS && renderWindowControls()}
    </div>
  );
};
