import React from 'react';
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
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
      <div className="flex items-center space-x-1">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={onOpenFolder}
          title="Open Downloads Folder"
        >
          <FolderIcon className="w-4 h-4" />
        </Button>

        <div className="h-4 w-px bg-slate-300 dark:bg-slate-600 mx-1" />

        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-3"
          onClick={onNewDownload}
          title="New Download"
        >
          <DownloadIcon className="w-4 h-4 mr-2" />
          New Download
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <Settings settings={settings} onSettingsChange={onSettingsChange} />
      </div>
    </div>
  );
};
