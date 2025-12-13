import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';
import { DownloadIcon, SettingsIcon, FolderIcon } from './ui/icons';

interface HelpDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpDialog: React.FC<HelpDialogProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-slate-200 dark:border-slate-700">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl font-bold text-slate-900 dark:text-slate-100">
            <div className="w-8 h-8 flex items-center justify-center">
              <img
                src="/app-icon.svg"
                alt="YouTube Video Downloader Logo"
                className="w-full h-full object-contain"
              />
            </div>
            Help & Getting Started
          </DialogTitle>
          <DialogDescription className="text-slate-600 dark:text-slate-400">
            Learn how to use YouTube Video Downloader effectively
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Getting Started */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100">
              Getting Started
            </h3>
            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <p>
                YouTube Video Downloader allows you to download high-quality videos and playlists
                from YouTube. Simply paste a YouTube URL and choose your preferred format.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-700" />

          {/* How to Use */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100">How to Use</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">1</span>
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    Enter YouTube URL
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Paste any YouTube video or playlist URL in the input field. The app
                    automatically detects the content type.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">2</span>
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">Choose Quality</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Select your preferred video quality from the available formats (1080p, 720p,
                    etc.).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">3</span>
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">Download</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Click the download button to start downloading. Monitor progress in the status
                    bar.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-700" />

          {/* Keyboard Shortcuts */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
                <path d="m6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"></path>
              </svg>
              Keyboard Shortcuts
            </h3>
            <div className="grid grid-cols-1 gap-2">
              <div className="flex items-center justify-between py-2 px-3 bg-slate-50 dark:bg-slate-800/50 rounded-md">
                <span className="text-sm text-slate-700 dark:text-slate-300">New Download</span>
                <Badge variant="outline" className="font-mono text-xs">
                  Ctrl+N
                </Badge>
              </div>
              <div className="flex items-center justify-between py-2 px-3 bg-slate-50 dark:bg-slate-800/50 rounded-md">
                <span className="text-sm text-slate-700 dark:text-slate-300">
                  Open Downloads Folder
                </span>
                <Badge variant="outline" className="font-mono text-xs">
                  Ctrl+O
                </Badge>
              </div>
              <div className="flex items-center justify-between py-2 px-3 bg-slate-50 dark:bg-slate-800/50 rounded-md">
                <span className="text-sm text-slate-700 dark:text-slate-300">Settings</span>
                <Badge variant="outline" className="font-mono text-xs">
                  Ctrl+,
                </Badge>
              </div>
              <div className="flex items-center justify-between py-2 px-3 bg-slate-50 dark:bg-slate-800/50 rounded-md">
                <span className="text-sm text-slate-700 dark:text-slate-300">Clear/Refresh</span>
                <Badge variant="outline" className="font-mono text-xs">
                  Ctrl+R
                </Badge>
              </div>
              <div className="flex items-center justify-between py-2 px-3 bg-slate-50 dark:bg-slate-800/50 rounded-md">
                <span className="text-sm text-slate-700 dark:text-slate-300">Quit Application</span>
                <Badge variant="outline" className="font-mono text-xs">
                  Ctrl+Q
                </Badge>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-700" />

          {/* Supported Formats */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100">
              Supported Content
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <h4 className="font-medium text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <DownloadIcon className="w-4 h-4" />
                  Videos
                </h4>
                <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                  <li>• Single videos</li>
                  <li>• Live streams</li>
                  <li>• Shorts</li>
                  <li>• Embedded videos</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <FolderIcon className="w-4 h-4" />
                  Playlists
                </h4>
                <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                  <li>• Public playlists</li>
                  <li>• User playlists</li>
                  <li>• Channel uploads</li>
                  <li>• Mix playlists</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-700" />

          {/* Settings */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <SettingsIcon className="w-5 h-5" />
              Settings
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Customize your download preferences including default quality, download location, and
              conversion options through the Settings dialog.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
