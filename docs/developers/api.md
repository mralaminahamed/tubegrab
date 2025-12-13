# TubeGrab API Reference

This document provides comprehensive API documentation for TubeGrab's frontend and backend interfaces.

## 📋 Table of Contents

- [Frontend APIs](#frontend-apis)
- [Backend APIs](#backend-apis)
- [Type Definitions](#type-definitions)
- [Error Handling](#error-handling)
- [Examples](#examples)

## 🎨 Frontend APIs

### React Components

#### App Component

**Location**: `src/App.tsx`

Main application component that orchestrates the entire UI.

**Props**: None

**State**:

```typescript
interface AppState {
  videoInfo: VideoInfo | null;
  playlistInfo: PlaylistInfo | null;
  selectedFormat: string | null;
  downloadProgress: DownloadProgress | null;
  settings: AppSettings;
  downloadHistory: DownloadHistoryItem[];
  error: string | null;
  success: string | null;
}
```

**Methods**:

- `handleUrlSubmit()`: Process URL input and fetch video/playlist info
- `handleDownload()`: Start video download
- `handleDownloadAllFromPlaylist()`: Download entire playlist
- `handleDownloadSelectedFromPlaylist()`: Download selected playlist videos
- `handleSettingsChange()`: Update application settings

#### VideoInfoDisplay Component

**Location**: `src/components/VideoInfoDisplay.tsx`

Displays video information and quality selection interface.

**Props**:

```typescript
interface VideoInfoDisplayProps {
  videoInfo: VideoInfo;
  selectedFormat: string | null;
  onFormatSelect: (formatId: string) => void;
  onDownload: () => void;
  isDownloading?: boolean;
  downloadPath: string;
}
```

**Features**:

- Video thumbnail and metadata display
- Quality filter buttons (All, 4K, 1080p, etc.)
- Format selection with radio buttons
- Download progress indication

#### Sidebar Component

**Location**: `src/components/Sidebar.tsx`

Collapsible sidebar with download history and quick actions.

**Props**:

```typescript
interface SidebarProps {
  downloadHistory: DownloadHistoryItem[];
  onHistoryItemClick?: (item: DownloadHistoryItem) => void;
  onClearHistory?: () => void;
  onOpenDownloadsFolder?: () => void;
}
```

**Features**:

- Resizable width (200px - 500px)
- Download history with status indicators
- Status summary (completed/failed/cancelled counts)
- Quick action buttons

### Custom Hooks

#### useLocalStorage

**Location**: `src/hooks/useLocalStorage.ts`

Persistent state management with localStorage.

```typescript
function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void];
```

**Parameters**:

- `key`: localStorage key
- `initialValue`: Default value if key doesn't exist

**Returns**: `[value, setValue]` tuple

#### useDownloadProgress

**Location**: `src/hooks/useDownloadProgress.ts`

Manages download progress monitoring.

```typescript
function useDownloadProgress(): {
  progress: DownloadProgress | null;
  isDownloading: boolean;
  startMonitoring: () => void;
  stopMonitoring: () => void;
};
```

## ⚙️ Backend APIs

### Tauri Commands

All backend operations are exposed as Tauri commands that can be called from the frontend.

#### Video Operations

##### `get_video_info`

**Signature**:

```rust
#[tauri::command]
pub async fn get_video_info(url: &str) -> Result<VideoInfo, String>
```

**Parameters**:

- `url`: YouTube video URL

**Returns**: `VideoInfo` object with video metadata and available formats

**Errors**:

- `"Invalid URL"`: URL is not a valid YouTube URL
- `"Video not found"`: Video doesn't exist or is private
- `"Network error"`: Failed to fetch video information

##### `download_video`

**Signature**:

```rust
#[tauri::command]
pub async fn download_video(options: DownloadOptions) -> Result<(), String>
```

**Parameters**:

```typescript
interface DownloadOptions {
  url: string; // YouTube video URL
  format_id: string; // Selected format ID
  output_path: string; // Download destination
  filename?: string; // Optional custom filename
}
```

**Returns**: `()` on success

**Errors**:

- `"Download failed"`: Generic download error
- `"Invalid path"`: Output path is invalid
- `"Insufficient space"`: Not enough disk space

#### Playlist Operations

##### `get_playlist_info`

**Signature**:

```rust
#[tauri::command]
pub async fn get_playlist_info(url: &str) -> Result<PlaylistInfo, String>
```

**Parameters**:

- `url`: YouTube playlist URL

**Returns**: `PlaylistInfo` with playlist metadata and video list

##### `download_playlist_videos`

**Signature**:

```rust
#[tauri::command]
pub async fn download_playlist_videos(
  playlist_url: &str,
  output_path: &str
) -> Result<(), String>
```

Downloads all videos in a playlist.

##### `download_selected_playlist_videos`

**Signature**:

```rust
#[tauri::command]
pub async fn download_selected_playlist_videos(
  video_urls: Vec<String>,
  output_path: &str
) -> Result<(), String>
```

Downloads selected videos from a playlist.

#### Settings Operations

##### `get_app_settings`

**Signature**:

```rust
#[tauri::command]
pub async fn get_app_settings() -> Result<AppSettings, String>
```

**Returns**: Current application settings

##### `save_app_settings`

**Signature**:

```rust
#[tauri::command]
pub async fn save_app_settings(settings: AppSettings) -> Result<(), String>
```

**Parameters**:

- `settings`: Complete settings object to save

#### Progress Monitoring

##### `get_download_progress`

**Signature**:

```rust
#[tauri::command]
pub async fn get_download_progress() -> Result<DownloadProgress, String>
```

**Returns**: Current download progress information

##### `cancel_download`

**Signature**:

```rust
#[tauri::command]
pub async fn cancel_download() -> Result<(), String>
```

Cancels the current download operation.

#### File System Operations

##### `select_download_folder`

**Signature**:

```rust
#[tauri::command]
pub async fn select_download_folder() -> Result<String, String>
```

Opens a folder selection dialog and returns the selected path.

##### `open_downloads_folder`

**Signature**:

```rust
#[tauri::command]
pub async fn open_downloads_folder() -> Result<(), String>
```

Opens the system's downloads folder in the file explorer.

#### History Operations

##### `save_download_history`

**Signature**:

```rust
#[tauri::command]
pub async fn save_download_history(history: Vec<DownloadHistoryItem>) -> Result<(), String>
```

**Parameters**:

- `history`: Array of download history items

##### `load_download_history`

**Signature**:

```rust
#[tauri::command]
pub async fn load_download_history() -> Result<Vec<DownloadHistoryItem>, String>
```

**Returns**: Array of download history items

##### `clear_download_history`

**Signature**:

```rust
#[tauri::command]
pub async fn clear_download_history() -> Result<(), String>
```

Clears all download history.

## 📝 Type Definitions

### Core Types

#### VideoInfo

```typescript
interface VideoInfo {
  id: string;
  title: string;
  duration: number; // Duration in seconds
  thumbnail: string; // Thumbnail URL
  formats: VideoFormat[]; // Available formats
  uploader: string;
  view_count?: number;
  upload_date?: string;
  description?: string;
}
```

#### VideoFormat

```typescript
interface VideoFormat {
  format_id: string;
  format_note: string;
  ext: string; // File extension
  filesize?: number; // File size in bytes
  vcodec: string; // Video codec
  acodec: string; // Audio codec
  resolution: string; // Resolution (e.g., "1920x1080")
  fps?: number; // Frames per second
  quality: string;
}
```

#### DownloadProgress

```typescript
interface DownloadProgress {
  status: DownloadStatus;
  progress: number; // 0-100 percentage
  speed?: string; // Download speed (e.g., "1.2MiB/s")
  eta?: string; // Estimated time remaining
  error?: string; // Error message if failed
}

type DownloadStatus = 'downloading' | 'converting' | 'completed' | 'error' | 'cancelled';
```

#### AppSettings

```typescript
interface AppSettings {
  downloadPath: string;
  preferredQuality: string;
  autoConvert: boolean;
  downloadHistory: DownloadHistoryItem[];
}
```

#### DownloadHistoryItem

```typescript
interface DownloadHistoryItem {
  id: string;
  title: string;
  url: string;
  timestamp: Date;
  status: 'completed' | 'failed' | 'cancelled';
}
```

### Playlist Types

#### PlaylistInfo

```typescript
interface PlaylistInfo {
  id: string;
  title: string;
  description?: string;
  uploader: string;
  video_count: number;
  videos: PlaylistVideo[];
}
```

#### PlaylistVideo

```typescript
interface PlaylistVideo {
  id: string;
  title: string;
  duration: number;
  thumbnail: string;
  uploader: string;
  url: string;
  view_count?: number;
  upload_date?: string;
  description?: string;
  formats?: VideoFormat[];
}
```

## 🚨 Error Handling

### Frontend Error Handling

```typescript
// Generic error handling pattern
try {
  const result = await YoutubeService.getVideoInfo(url);
  // Handle success
} catch (error) {
  if (error instanceof Error) {
    setError(error.message);
  } else {
    setError('An unknown error occurred');
  }
}
```

### Backend Error Handling

```rust
// Result-based error handling
pub async fn download_video(options: DownloadOptions) -> Result<(), String> {
    // Validate inputs
    if options.url.is_empty() {
        return Err("URL cannot be empty".to_string());
    }

    // Perform operation
    match perform_download(&options).await {
        Ok(_) => Ok(()),
        Err(e) => Err(format!("Download failed: {}", e)),
    }
}
```

### Common Error Types

- **Network Errors**: Connection issues, timeouts
- **Validation Errors**: Invalid URLs, missing parameters
- **File System Errors**: Permission denied, disk full
- **External Tool Errors**: yt-dlp failures, format issues

## 💡 Examples

### Basic Video Download

```typescript
// Frontend: Start download
const handleDownload = async () => {
  if (!videoInfo || !selectedFormat) return;

  try {
    await YoutubeService.downloadVideo({
      url: `https://youtu.be/${videoInfo.id}`,
      format_id: selectedFormat,
      output_path: settings.downloadPath,
    });

    // Monitor progress
    monitorDownloadProgress();
  } catch (error) {
    setError('Download failed');
  }
};
```

### Settings Management

```typescript
// Load settings
const loadSettings = async () => {
  try {
    const savedSettings = await YoutubeService.getAppSettings();
    setSettings(savedSettings);
  } catch (error) {
    // Use defaults if loading fails
    setSettings(defaultSettings);
  }
};

// Save settings
const saveSettings = async (newSettings: AppSettings) => {
  try {
    await YoutubeService.saveAppSettings(newSettings);
    setSettings(newSettings);
    setSuccess('Settings saved!');
  } catch (error) {
    setError('Failed to save settings');
  }
};
```

### Playlist Download

```typescript
// Download entire playlist
const downloadPlaylist = async (playlistUrl: string) => {
  try {
    await YoutubeService.downloadPlaylistVideos(playlistUrl, settings.downloadPath);
  } catch (error) {
    setError('Playlist download failed');
  }
};

// Download selected videos
const downloadSelectedVideos = async (videoUrls: string[]) => {
  try {
    await YoutubeService.downloadSelectedPlaylistVideos(videoUrls, settings.downloadPath);
  } catch (error) {
    setError('Selected videos download failed');
  }
};
```

### Progress Monitoring

```typescript
// Monitor download progress
const monitorProgress = async () => {
  try {
    const progress = await YoutubeService.getDownloadProgress();
    setDownloadProgress(progress);

    if (progress.status === 'completed') {
      // Handle completion
      addToHistory(videoInfo.title, videoInfo.id, 'completed');
    } else if (progress.status === 'error') {
      // Handle error
      setError(progress.error || 'Download failed');
    }
  } catch (error) {
    // Handle monitoring error
  }
};
```

---

**For implementation details, see the source code in `src/` and `src-tauri/src/`.**

_Last updated: December 2025_</content>
<parameter name="filePath">docs/developers/API.md
