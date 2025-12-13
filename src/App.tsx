import { useState, useEffect } from 'react';
import { UrlInput } from './components/UrlInput';
import { VideoInfoDisplay } from './components/VideoInfoDisplay';
import { PlaylistDisplay } from './components/PlaylistDisplay';
import { DownloadProgressBar } from './components/DownloadProgressBar';
import { YoutubeService } from './services/youtubeService';
import { VideoInfo, PlaylistInfo, PlaylistVideo, DownloadProgress, AppSettings } from './types';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { Switch } from './components/ui/switch';
import { Badge } from './components/ui/badge';
import { SettingsIcon, AlertIcon, RefreshIcon } from './components/ui/icons';
import './App.scss';

interface DownloadHistoryItem {
  id: string;
  title: string;
  url: string;
  timestamp: Date;
  status: 'completed' | 'failed' | 'cancelled';
}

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
  });
  const [downloadPath, setDownloadPath] = useState<string>(settings.downloadPath);

  // Load settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        // Get default download path
        const defaultPath = await YoutubeService.selectDownloadFolder();

        const savedSettings = await YoutubeService.getAppSettings();
        const finalSettings = {
          ...savedSettings,
          downloadPath: savedSettings.downloadPath || defaultPath,
        };

        setSettings(finalSettings);
        setDownloadPath(finalSettings.downloadPath);
      } catch (err) {
        // Failed to load settings, use default path
        try {
          const defaultPath = await YoutubeService.selectDownloadFolder();
          setDownloadPath(defaultPath);
          setSettings(prev => ({ ...prev, downloadPath: defaultPath }));
        } catch (fallbackErr) {
          setDownloadPath('./Downloads');
          setSettings(prev => ({ ...prev, downloadPath: './Downloads' }));
        }
      }
    };
    loadSettings();
  }, []);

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
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  const handleDownloadAllFromPlaylist = async (playlistUrl: string) => {
    try {
      setDownloadProgress({
        status: 'downloading',
        progress: 0,
        speed: undefined,
        eta: undefined,
        error: undefined,
      });

      await YoutubeService.downloadPlaylistVideos(playlistUrl, downloadPath);
      monitorDownloadProgress();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setDownloadProgress(null);
    }
  };

  const handleError = (errorMsg: string) => {
    setError(errorMsg);
    setVideoInfo(null);
  };

  const handleDownload = async () => {
    if (!videoInfo || !selectedFormat) return;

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
        output_path: downloadPath,
      };

      await YoutubeService.downloadVideo(options);
      monitorDownloadProgress();
    } catch (err) {
      setError(err as string);
      setDownloadProgress(null); // Clear progress on error
      addToHistory(videoInfo.title, videoInfo.id, 'failed');
    }
  };

  const monitorDownloadProgress = () => {
    const interval = setInterval(async () => {
      try {
        const progress = await YoutubeService.getDownloadProgress();
        setDownloadProgress(progress);

        if (progress.status === 'completed') {
          clearInterval(interval);
          if (videoInfo) {
            addToHistory(videoInfo.title, videoInfo.id, 'completed');
          }
          setTimeout(() => setDownloadProgress(null), 3000);
        } else if (progress.status === 'error') {
          clearInterval(interval);
          if (videoInfo) {
            addToHistory(videoInfo.title, videoInfo.id, 'failed');
          }
        }
      } catch (err) {
        clearInterval(interval);
        setError(err instanceof Error ? err.message : String(err));
      }
    }, 1000);
  };

  const addToHistory = (title: string, url: string, status: DownloadHistoryItem['status']) => {
    const newItem: DownloadHistoryItem = {
      id: Date.now().toString(),
      title,
      url,
      timestamp: new Date(),
      status,
    };
    setDownloadHistory(prev => [newItem, ...prev.slice(0, 9)]); // Keep last 10 items
  };

  const handleCancelDownload = async () => {
    try {
      await YoutubeService.cancelDownload();
      setDownloadProgress(null);
      if (videoInfo) {
        addToHistory(videoInfo.title, videoInfo.id, 'cancelled');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  const selectDownloadFolder = async () => {
    try {
      const path = await YoutubeService.selectDownloadFolder();
      setDownloadPath(path);
      const newSettings = { ...settings, downloadPath: path };
      setSettings(newSettings);
      await YoutubeService.saveAppSettings(newSettings);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 text-slate-900 dark:text-slate-100">
      {/* Header */}
      <header className="relative z-10 pt-16 pb-8">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            YouTube Video Downloader
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Download YouTube videos in high quality with our fast and secure downloader
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 xl:gap-8 items-start">
        {/* Main Content Area */}
        <div className="flex flex-col gap-6">
          {/* URL Input Section */}
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                Start Your Download
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400 text-base">
                Paste a YouTube URL below and choose your preferred quality
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <UrlInput
                onVideoInfo={handleVideoInfo}
                onPlaylistInfo={handlePlaylistInfo}
                onError={handleError}
              />

              {/* Error Alert */}
              {error && (
                <Alert
                  variant="destructive"
                  className="border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800"
                >
                  <AlertIcon className="w-5 h-5" />
                  <AlertTitle className="text-red-800 dark:text-red-200">Download Error</AlertTitle>
                  <AlertDescription className="text-red-700 dark:text-red-300">
                    {error}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          {/* Video Info Display */}
          {videoInfo && (
            <VideoInfoDisplay
              videoInfo={videoInfo}
              selectedFormat={selectedFormat}
              onFormatSelect={setSelectedFormat}
            />
          )}

          {/* Playlist Display */}
          {playlistInfo && (
            <PlaylistDisplay
              playlistInfo={playlistInfo}
              onVideoSelect={handlePlaylistVideoSelect}
              onDownloadAll={handleDownloadAllFromPlaylist}
              selectedVideoIds={[]}
            />
          )}

          {/* Download Controls */}
          {videoInfo && selectedFormat && (
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  Welcome to YouTube Downloader
                </CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-400 text-base">
                  Paste a YouTube URL below to get started. We support videos, playlists, and more!
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                      📁 Download Location
                    </label>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={downloadPath}
                        onChange={e => setDownloadPath(e.target.value)}
                        placeholder="~/Downloads"
                        className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <Button
                        onClick={selectDownloadFolder}
                        variant="outline"
                        size="default"
                        className="px-6"
                      >
                        Browse
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-center pt-4">
                    <Button
                      onClick={handleDownload}
                      disabled={!!downloadProgress}
                      size="lg"
                      className="px-12 py-4 text-lg font-semibold bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                    >
                      <span className="mr-3 text-xl">🚀</span>
                      {downloadProgress ? 'Downloading...' : 'Start Download'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Download Progress */}
          {downloadProgress && (
            <DownloadProgressBar
              progress={downloadProgress}
              onCancel={handleCancelDownload}
              videoInfo={videoInfo}
            />
          )}
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6 sticky top-6">
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshIcon className="w-5 h-5 text-blue-600" />
                Recent Downloads
              </CardTitle>
              <CardDescription>Your download history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {downloadHistory.length === 0 ? (
                  <div className="text-center py-8">
                    <svg
                      className="w-12 h-12 text-slate-400 mx-auto mb-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">No downloads yet</p>
                  </div>
                ) : (
                  downloadHistory.map(item => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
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
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="w-5 h-5 text-slate-600" />
                Settings
              </CardTitle>
              <CardDescription>Customize your experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Auto Convert
                    </label>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Convert to MP4 automatically
                    </p>
                  </div>
                  <Switch
                    checked={settings.autoConvert}
                    onCheckedChange={async checked => {
                      const newSettings = { ...settings, autoConvert: checked };
                      setSettings(newSettings);
                      try {
                        await YoutubeService.saveAppSettings(newSettings);
                      } catch (err) {
                        console.error('Failed to save settings:', err);
                      }
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default App;
