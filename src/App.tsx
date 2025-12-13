import { useState, useEffect } from 'react';
import { listen } from '@tauri-apps/api/event';
import { UrlInput } from './components/UrlInput';
import { VideoInfoDisplay } from './components/VideoInfoDisplay';
import { PlaylistDisplay } from './components/PlaylistDisplay';
import { DownloadProgressBar } from './components/DownloadProgressBar';
import { Toolbar } from './components/Toolbar';
import { Sidebar } from './components/Sidebar';
import { AboutDialog } from './components/AboutDialog';
import { HelpDialog } from './components/HelpDialog';
import { YoutubeService } from './services/youtubeService';
import {
  VideoInfo,
  PlaylistInfo,
  PlaylistVideo,
  DownloadProgress,
  AppSettings,
  DownloadHistoryItem,
} from './types';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { AlertIcon, DownloadIcon } from './components/ui/icons';
import './App.scss';

function App() {
  // Main state
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [playlistInfo, setPlaylistInfo] = useState<PlaylistInfo | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<DownloadProgress | null>(null);
  const [error, setError] = useState<string>('');
  const [downloadHistory, setDownloadHistory] = useState<DownloadHistoryItem[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    downloadPath: '',
    preferredQuality: 'best',
    autoConvert: false,
    downloadHistory: [],
  });

  // Dialog states
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Load settings and history on mount
  useEffect(() => {
    const loadSettingsAndHistory = async () => {
      try {
        // Get default download path
        const defaultPath = await YoutubeService.selectDownloadFolder();

        const savedSettings = await YoutubeService.getAppSettings();
        const finalSettings = {
          ...savedSettings,
          downloadPath: savedSettings.downloadPath || defaultPath,
          downloadHistory: savedSettings.downloadHistory || [],
        };

        setSettings(finalSettings);
        setDownloadHistory(finalSettings.downloadHistory);
      } catch (_err) {
        // Failed to load settings, use defaults
        try {
          const defaultPath = await YoutubeService.selectDownloadFolder();
          const defaultSettings: AppSettings = {
            downloadPath: defaultPath,
            preferredQuality: 'best',
            autoConvert: false,
            downloadHistory: [],
          };
          setSettings(defaultSettings);
          setDownloadHistory([]);
        } catch (_fallbackErr) {
          const fallbackSettings: AppSettings = {
            downloadPath: './Downloads',
            preferredQuality: 'best',
            autoConvert: false,
            downloadHistory: [],
          };
          setSettings(fallbackSettings);
          setDownloadHistory([]);
        }
      }
    };
    loadSettingsAndHistory();
  }, []);

  // Menu event listeners
  useEffect(() => {
    let unlisteners: (() => void)[] = [];

    const setupListeners = async () => {
      try {
        // Listen for menu events from Rust backend
        const unlistenNewDownload = await listen('menu-new-download', () => {
          setVideoInfo(null);
          setPlaylistInfo(null);
          setError('');
          const urlInput = document.querySelector('input[type="url"]') as HTMLInputElement;
          if (urlInput) {
            urlInput.focus();
          }
        });

        const unlistenOpenDownloads = await listen('menu-open-downloads', () => {
          YoutubeService.openDownloadsFolder().catch(() => {});
        });

        const unlistenShowSettings = await listen('menu-show-settings', () => {
          const settingsButton = document.querySelector('[data-settings-trigger]') as HTMLElement;
          if (settingsButton) {
            settingsButton.click();
          }
        });

        const unlistenShowHelp = await listen('menu-show-help', () => {
          setIsHelpOpen(true);
        });

        const unlistenShowAbout = await listen('menu-show-about', () => {
          setIsAboutOpen(true);
        });

        unlisteners = [
          unlistenNewDownload,
          unlistenOpenDownloads,
          unlistenShowSettings,
          unlistenShowHelp,
          unlistenShowAbout,
        ];
      } catch (_error) {
        // Silently handle listener setup errors
      }
    };

    setupListeners();

    return () => {
      unlisteners.forEach(unlisten => unlisten());
    };
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+N or Cmd+N: New download (focus URL input)
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        setVideoInfo(null);
        setPlaylistInfo(null);
        setError('');
        // Focus URL input if it exists
        const urlInput = document.querySelector('input[type="url"]') as HTMLInputElement;
        if (urlInput) {
          urlInput.focus();
        }
      }

      // Ctrl+O or Cmd+O: Open downloads folder
      if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
        e.preventDefault();
        YoutubeService.openDownloadsFolder().catch(() => {
          // Silently handle folder opening errors
        });
      }

      // Ctrl+, or Cmd+, : Open settings
      if ((e.ctrlKey || e.metaKey) && e.key === ',') {
        e.preventDefault();
        // Settings is handled by the Settings component, but we could trigger it
        const settingsButton = document.querySelector('[data-settings-trigger]') as HTMLElement;
        if (settingsButton) {
          settingsButton.click();
        }
      }

      // Escape: Clear current state
      if (e.key === 'Escape') {
        if (downloadProgress && downloadProgress.status === 'downloading') {
          // Don't clear if downloading, let user cancel explicitly
          return;
        }
        setVideoInfo(null);
        setPlaylistInfo(null);
        setError('');
      }

      // Ctrl+R or Cmd+R: Refresh/clear (alternative to Escape)
      if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        setVideoInfo(null);
        setPlaylistInfo(null);
        setError('');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [downloadProgress]);

  const handleVideoInfo = (info: VideoInfo) => {
    setVideoInfo(info);
    setPlaylistInfo(null); // Clear playlist when showing video
    setError('');
    // Auto-select best quality format
    const bestFormat =
      info.formats.find(f => f.quality.includes('1080p')) ||
      info.formats.find(f => f.quality.includes('720p')) ||
      info.formats[0];
    setSelectedFormat(bestFormat?.format_id || null);
  };

  const handlePlaylistInfo = (info: PlaylistInfo) => {
    setPlaylistInfo(info);
    setVideoInfo(null); // Clear video when showing playlist
    setError('');
  };

  const handlePlaylistVideoSelect = async (video: PlaylistVideo) => {
    try {
      // Get full video info for the selected playlist video
      const videoInfo: VideoInfo = await YoutubeService.getVideoInfo(video.url);
      setVideoInfo(videoInfo);
      setPlaylistInfo(null); // Clear playlist when showing video
      // Auto-select best quality format
      const bestFormat =
        videoInfo.formats.find(f => f.quality.includes('1080p')) ||
        videoInfo.formats.find(f => f.quality.includes('720p')) ||
        videoInfo.formats[0];
      setSelectedFormat(bestFormat?.format_id || null);
    } catch (_err) {
      setError('Failed to process video information');
    }
  };

  const handleDownload = async () => {
    if (!videoInfo || !selectedFormat) return;

    // Prevent concurrent downloads
    if (downloadProgress && downloadProgress.status === 'downloading') {
      setError(
        'A download is already in progress. Please wait for it to complete or cancel it first.'
      );
      return;
    }

    // Validate download path
    if (!settings.downloadPath || settings.downloadPath.trim() === '') {
      setError('Download path is not configured. Please set a valid download path in settings.');
      return;
    }

    try {
      // Initialize progress to show download has started
      setDownloadProgress({
        status: 'downloading',
        progress: 0,
        speed: undefined,
        eta: undefined,
        error: undefined,
      });

      const options = {
        url: `https://youtu.be/${videoInfo.id}`,
        format_id: selectedFormat,
        output_path: settings.downloadPath,
      };

      await YoutubeService.downloadVideo(options);
      monitorDownloadProgress();
    } catch (_err) {
      setError('Failed to start download');
      setDownloadProgress(null); // Clear progress on error
      await addToHistory(videoInfo.title, videoInfo.id, 'failed');
    }
  };

  const handleDownloadAllFromPlaylist = async (playlistUrl: string) => {
    if (!playlistInfo) return;

    // Prevent concurrent downloads
    if (downloadProgress && downloadProgress.status === 'downloading') {
      setError(
        'A download is already in progress. Please wait for it to complete or cancel it first.'
      );
      return;
    }

    // Validate download path
    if (!settings.downloadPath || settings.downloadPath.trim() === '') {
      setError('Download path is not configured. Please set a valid download path in settings.');
      return;
    }

    try {
      setDownloadProgress({
        status: 'downloading',
        progress: 0,
        speed: undefined,
        eta: undefined,
        error: undefined,
      });

      await YoutubeService.downloadPlaylistVideos(playlistUrl, settings.downloadPath);
      monitorDownloadProgress();
    } catch (_err) {
      setError('Failed to download playlist');
      setDownloadProgress(null);
    }
  };

  const handleDownloadSelectedFromPlaylist = async (videoUrls: string[]) => {
    if (videoUrls.length === 0) return;

    // Prevent concurrent downloads
    if (downloadProgress && downloadProgress.status === 'downloading') {
      setError(
        'A download is already in progress. Please wait for it to complete or cancel it first.'
      );
      return;
    }

    // Validate download path
    if (!settings.downloadPath || settings.downloadPath.trim() === '') {
      setError('Download path is not configured. Please set a valid download path in settings.');
      return;
    }

    try {
      setDownloadProgress({
        status: 'downloading',
        progress: 0,
        speed: undefined,
        eta: undefined,
        error: undefined,
      });

      await YoutubeService.downloadSelectedPlaylistVideos(videoUrls, settings.downloadPath);
      monitorDownloadProgress();

      // Add to history for each downloaded video
      // Note: We don't have individual video info here, so we'll add a generic entry
      await addToHistory(
        `Downloaded ${videoUrls.length} selected videos`,
        videoUrls[0],
        'completed'
      );
    } catch (_err) {
      setError('Failed to download selected videos');
      setDownloadProgress(null);
      await addToHistory(
        `Failed to download ${videoUrls.length} selected videos`,
        videoUrls[0],
        'failed'
      );
    }
  };

  const handleError = (errorMsg: string) => {
    setError(errorMsg);
    setVideoInfo(null);
  };

  const monitorDownloadProgress = () => {
    const interval = setInterval(async () => {
      try {
        const progress = await YoutubeService.getDownloadProgress();
        setDownloadProgress(progress);

        if (progress.status === 'completed') {
          clearInterval(interval);
          if (videoInfo) {
            await addToHistory(videoInfo.title, videoInfo.id, 'completed');
          }
          setTimeout(() => setDownloadProgress(null), 3000);
        } else if (progress.status === 'error') {
          clearInterval(interval);
          if (videoInfo) {
            await addToHistory(videoInfo.title, videoInfo.id, 'failed');
          }
        }
      } catch (_err) {
        clearInterval(interval);
        setError('Download monitoring failed');
      }
    }, 1000);
  };

  const addToHistory = async (
    title: string,
    url: string,
    status: DownloadHistoryItem['status']
  ) => {
    const newItem: DownloadHistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title,
      url,
      timestamp: new Date(),
      status,
    };
    const updatedHistory = [newItem, ...downloadHistory].slice(0, 100); // Keep last 100 items
    setDownloadHistory(updatedHistory);

    // Update settings with new history
    const updatedSettings = { ...settings, downloadHistory: updatedHistory };
    setSettings(updatedSettings);

    // History is saved as part of settings, no need for separate call
  };

  const handleCancelDownload = async () => {
    try {
      await YoutubeService.cancelDownload();
      setDownloadProgress(null);
      if (videoInfo) {
        await addToHistory(videoInfo.title, videoInfo.id, 'cancelled');
      }
    } catch (_err) {
      setError('Failed to cancel download');
    }
  };

  const handleClearHistory = async () => {
    setDownloadHistory([]);
    const updatedSettings = { ...settings, downloadHistory: [] };
    setSettings(updatedSettings);

    try {
      await YoutubeService.clearDownloadHistory();
    } catch (_err) {
      // Silently handle clear errors
    }
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-system antialiased pt-10">
      <Toolbar
        settings={settings}
        onSettingsChange={setSettings}
        onNewDownload={() => {
          setVideoInfo(null);
          setPlaylistInfo(null);
          setError('');
        }}
        onOpenFolder={async () => {
          try {
            await YoutubeService.openDownloadsFolder();
          } catch (_err) {
            // Silently handle folder opening errors
          }
        }}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          downloadHistory={downloadHistory}
          onHistoryItemClick={item => {
            // Handle history item click - could show details or re-download
            // For now, copy the URL to clipboard for re-download
            if (item.url) {
              navigator.clipboard.writeText(item.url).catch(() => {
                // Silently handle clipboard errors
              });
            }
          }}
          onClearHistory={handleClearHistory}
          onOpenDownloadsFolder={async () => {
            try {
              await YoutubeService.openDownloadsFolder();
            } catch (_err) {
              // Silently handle folder opening errors
            }
          }}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 p-6 overflow-y-auto scrollbar-hide">
            <div className="max-w-4xl mx-auto space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DownloadIcon className="w-5 h-5" />
                    Download Videos
                  </CardTitle>
                  <CardDescription>Enter a YouTube URL to get started</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <UrlInput
                    onVideoInfo={handleVideoInfo}
                    onPlaylistInfo={handlePlaylistInfo}
                    onError={handleError}
                  />

                  {error && (
                    <Alert variant="destructive">
                      <AlertIcon className="h-4 w-4" />
                      <AlertTitle>Download Error</AlertTitle>
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>

              {videoInfo && (
                <VideoInfoDisplay
                  videoInfo={videoInfo}
                  selectedFormat={selectedFormat}
                  onFormatSelect={setSelectedFormat}
                  onDownload={handleDownload}
                  isDownloading={!!downloadProgress}
                  downloadPath={settings.downloadPath}
                />
              )}

              {playlistInfo && (
                <PlaylistDisplay
                  playlistInfo={playlistInfo}
                  onVideoSelect={handlePlaylistVideoSelect}
                  onDownloadAll={handleDownloadAllFromPlaylist}
                  onDownloadSelected={handleDownloadSelectedFromPlaylist}
                  selectedVideoIds={[]}
                />
              )}

              {downloadProgress && (
                <DownloadProgressBar
                  progress={downloadProgress}
                  onCancel={handleCancelDownload}
                  videoInfo={videoInfo}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <AboutDialog isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
      <HelpDialog isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
}

export default App;
