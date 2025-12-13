import React from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { Button } from './ui/button';
import { Settings } from './Settings';
import { AppSettings } from '../types';
import { DownloadIcon, FolderIcon, MinusIcon, MaximizeIcon, XIcon } from './ui/icons';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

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
            <MinusIcon className="w-4 h-4" />
          </button>
          <button
            className="window-control-button windows-style maximize-button"
            title="Maximize"
            onClick={handleMaximize}
            aria-label="Maximize window"
          >
            <MaximizeIcon className="w-4 h-4" />
          </button>
          <button
            className="window-control-button windows-style close-button"
            title="Close"
            onClick={handleClose}
            aria-label="Close window"
          >
            <XIcon className="w-4 h-4" />
          </button>
        </div>
      );
    }
  };

  return (
    <TooltipProvider>
      <div className="h-10 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex fixed top-0 left-0 right-0 z-50 select-none">
        {isMacOS && renderWindowControls()}

        <div
          data-tauri-drag-region
          className="flex-1 flex items-center justify-between px-4 h-full"
        >
          <div className="flex items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 transition-colors duration-150"
                  onClick={onOpenFolder}
                  aria-label="Open Downloads Folder"
                >
                  <FolderIcon className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Open Downloads Folder</p>
              </TooltipContent>
            </Tooltip>

            <div className="h-4 w-px bg-slate-300 dark:bg-slate-600" />

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors duration-150"
                  onClick={onNewDownload}
                  aria-label="Start New Download"
                >
                  <DownloadIcon className="w-4 h-4 mr-2" />
                  New Download
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Start New Download</p>
              </TooltipContent>
            </Tooltip>
          </div>

          <div className="flex items-center">
            <Settings settings={settings} onSettingsChange={onSettingsChange} />
          </div>
        </div>

        {!isMacOS && renderWindowControls()}
      </div>
    </TooltipProvider>
  );
};
