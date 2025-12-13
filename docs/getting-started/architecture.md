# TubeGrab Architecture

This document provides a comprehensive overview of TubeGrab's system architecture, design patterns, and technical decisions.

## 📋 Table of Contents

- [System Overview](#system-overview)
- [Architecture Patterns](#architecture-patterns)
- [Frontend Architecture](#frontend-architecture)
- [Backend Architecture](#backend-architecture)
- [Data Flow](#data-flow)
- [State Management](#state-management)
- [Component Architecture](#component-architecture)
- [Security Considerations](#security-considerations)

## 🏗️ System Overview

TubeGrab is a modern desktop application built with a client-server-like architecture, where the frontend (React) communicates with the backend (Tauri/Rust) which interfaces with external tools.

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React UI      │    │   Tauri Core    │    │   yt-dlp CLI    │
│   (Frontend)    │◄──►│   (Backend)     │◄──►│   (External)    │
│                 │    │                 │    │                 │
│ • Components    │    │ • Commands      │    │ • Download      │
│ • State Mgmt    │    │ • File System   │    │ • Format Info   │
│ • User Input    │    │ • Settings      │    │ • Progress      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🏛️ Architecture Patterns

### Frontend Patterns

- **Component Composition**: Reusable UI components with clear APIs
- **Custom Hooks**: Encapsulated stateful logic
- **Compound Components**: Related components grouped together
- **Render Props**: Flexible component APIs

### Backend Patterns

- **Command Pattern**: Tauri commands for frontend-backend communication
- **Repository Pattern**: Data access abstraction
- **Error Handling**: Result types for robust error management
- **Dependency Injection**: Clean architecture principles

### Cross-Cutting Concerns

- **Error Boundaries**: Graceful error handling in React
- **Loading States**: Consistent loading UI patterns
- **Validation**: Input validation at multiple layers
- **Logging**: Structured logging for debugging

## 🎨 Frontend Architecture

### Component Hierarchy

```
App (Root)
├── Toolbar (Navigation)
├── UrlInput (Main Input)
├── VideoInfoDisplay (Video Details)
│   ├── Video Thumbnail
│   ├── Video Metadata
│   ├── Quality Selector
│   └── Download Controls
├── PlaylistDisplay (Playlist View)
├── Sidebar (History & Status)
│   ├── Download History
│   ├── Status Summary
│   └── Quick Actions
└── Settings (Configuration)
```

### State Management

#### Local State (useState)

- Component-specific state
- Form inputs and UI state
- Temporary loading states

#### Global State (Context + Reducer)

- Application settings
- Download progress
- User preferences
- Download history

#### Server State (Tauri Commands)

- Video information
- Download operations
- File system operations
- Settings persistence

### Component Patterns

#### Container/Presentational Pattern

```tsx
// Container Component (Logic)
const VideoInfoContainer = () => {
  const [videoInfo, setVideoInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFetchInfo = async (url: string) => {
    setLoading(true);
    try {
      const info = await YoutubeService.getVideoInfo(url);
      setVideoInfo(info);
    } finally {
      setLoading(false);
    }
  };

  return <VideoInfoDisplay videoInfo={videoInfo} loading={loading} onFetchInfo={handleFetchInfo} />;
};

// Presentational Component (UI)
const VideoInfoDisplay = ({ videoInfo, loading, onFetchInfo }) => {
  // Pure UI rendering logic
};
```

#### Custom Hooks Pattern

```tsx
// Custom Hook for Download Logic
const useDownload = () => {
  const [progress, setProgress] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const startDownload = async (options: DownloadOptions) => {
    setIsDownloading(true);
    try {
      await YoutubeService.downloadVideo(options);
      // Monitor progress...
    } finally {
      setIsDownloading(false);
    }
  };

  return { progress, isDownloading, startDownload };
};
```

## ⚙️ Backend Architecture

### Tauri Command Structure

```rust
// Command Registration
#[tauri::command]
pub async fn download_video(options: DownloadOptions) -> Result<(), String> {
    // Implementation
}

// Command Handler Pattern
pub async fn download_video(options: DownloadOptions) -> Result<(), String> {
    // Input validation
    validate_download_options(&options)?;

    // Business logic
    let result = perform_download(&options).await?;

    // Response formatting
    Ok(result)
}
```

### Error Handling Strategy

```rust
// Result-based Error Handling
pub async fn download_video(options: DownloadOptions) -> Result<(), String> {
    fs::create_dir_all(&options.output_path)
        .map_err(|e| format!("Failed to create output directory: {}", e))?;

    // Continue with download logic...
    Ok(())
}
```

### File System Operations

```rust
// Safe Path Handling
fn get_settings_path() -> Result<PathBuf, String> {
    let mut path = dirs::data_dir()
        .ok_or("Could not find data directory")?;

    path.push("tubegrab");
    fs::create_dir_all(&path)
        .map_err(|e| format!("Failed to create settings directory: {}", e))?;

    path.push("settings.json");
    Ok(path)
}
```

## 🔄 Data Flow

### Download Flow

```
User Input → URL Validation → Video Info Fetch → Quality Selection → Download Start → Progress Monitoring → Completion
    ↓            ↓                ↓                ↓                ↓            ↓                ↓
Frontend  →  Tauri Command  →  yt-dlp Call   →  File System   →  Progress Updates →  UI Updates
```

### Settings Flow

```
Settings Change → Validation → Save to File → Update Memory → UI Update
      ↓              ↓            ↓              ↓            ↓
  Frontend    →  Input Checks →  JSON Write  →  State Update →  Re-render
```

### Error Flow

```
Error Occurs → Error Boundary → Error Logging → User Notification → Recovery Options
    ↓              ↓                ↓                ↓                ↓
Exception   →  Catch Block   →  Console/Files →  Toast/Alert   →  Retry/Cancel
```

## 📊 State Management

### Application State Structure

```typescript
interface AppState {
  // Core data
  videoInfo: VideoInfo | null;
  playlistInfo: PlaylistInfo | null;
  selectedFormat: string | null;

  // UI state
  isLoading: boolean;
  error: string | null;
  success: string | null;

  // Download state
  downloadProgress: DownloadProgress | null;

  // Settings
  settings: AppSettings;

  // History
  downloadHistory: DownloadHistoryItem[];
}
```

### State Update Patterns

#### Optimistic Updates

```typescript
const handleDownloadStart = async () => {
  // Optimistically update UI
  setDownloadProgress({ status: 'downloading', progress: 0 });

  try {
    await YoutubeService.downloadVideo(options);
  } catch (error) {
    // Revert on error
    setDownloadProgress(null);
    setError('Download failed');
  }
};
```

#### Error Recovery

```typescript
const handleRetryDownload = async () => {
  setError(null);
  setDownloadProgress(null);
  // Retry logic...
};
```

## 🧩 Component Architecture

### Component Categories

#### Layout Components

- `App`: Root layout and routing
- `Toolbar`: Navigation and actions
- `Sidebar`: Secondary content and navigation

#### Feature Components

- `UrlInput`: Main user input component
- `VideoInfoDisplay`: Video information and controls
- `PlaylistDisplay`: Playlist management
- `Settings`: Configuration interface

#### UI Components (shadcn/ui)

- `Button`: Interactive buttons
- `Input`: Form inputs
- `Card`: Content containers
- `Dialog`: Modal dialogs
- `Progress`: Progress indicators

### Component Communication

#### Props Down, Events Up

```tsx
// Parent component
<VideoInfoDisplay
  videoInfo={videoInfo}
  onFormatSelect={handleFormatSelect}
  onDownload={handleDownload}
/>;

// Child component
const VideoInfoDisplay = ({ videoInfo, onFormatSelect, onDownload }) => {
  // Handle user interactions
  const handleFormatClick = formatId => {
    onFormatSelect(formatId);
  };
};
```

#### Context for Global State

```tsx
// Settings Context
const SettingsContext = createContext<SettingsContextType | null>(null);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
};
```

## 🔒 Security Considerations

### Frontend Security

- **Input Sanitization**: All user inputs are validated
- **XSS Prevention**: React's built-in XSS protection
- **CSP Headers**: Content Security Policy implementation
- **Safe File Handling**: Restricted file operations

### Backend Security

- **Path Traversal**: Prevent directory traversal attacks
- **Command Injection**: Safe command execution
- **File Permissions**: Proper access controls
- **Input Validation**: Server-side validation

### Network Security

- **HTTPS Only**: Secure external communications
- **Request Limits**: Rate limiting for API calls
- **Error Handling**: Don't leak sensitive information
- **Certificate Validation**: Proper SSL verification

## 🚀 Performance Optimizations

### Frontend Optimizations

- **Code Splitting**: Lazy loading of routes and components
- **Memoization**: React.memo for expensive components
- **Virtual Scrolling**: For large lists
- **Image Optimization**: Lazy loading and compression

### Backend Optimizations

- **Async Processing**: Non-blocking operations
- **Memory Management**: Efficient resource usage
- **Caching**: Settings and metadata caching
- **Concurrent Downloads**: Parallel processing where safe

### Bundle Optimization

- **Tree Shaking**: Remove unused code
- **Minification**: Reduce bundle size
- **Compression**: Gzip/Brotli compression
- **CDN**: Static asset delivery

## 🧪 Testing Strategy

### Testing Pyramid

```
┌─────────────┐  E2E Tests (Playwright)
│   Manual     │  User Workflow Testing
├─────────────┤
│ Integration │  Component + API Testing
├─────────────┤
│   Unit      │  Function & Component Testing
└─────────────┘
```

### Test Categories

- **Unit Tests**: Pure functions, utilities, hooks
- **Component Tests**: React component rendering and interaction
- **Integration Tests**: API calls, state management, file operations
- **E2E Tests**: Complete user workflows and critical paths

## 📈 Monitoring & Analytics

### Application Metrics

- **Performance**: Startup time, memory usage, CPU usage
- **Errors**: Exception tracking and error rates
- **Downloads**: Success rates, failure reasons, average speeds
- **User Behavior**: Feature usage, common workflows

### Logging Strategy

```rust
// Structured logging
info!("Download started: {}", video_id);
warn!("Download failed: {}", error);
error!("Critical error: {}", error);
```

### Health Checks

- **System Resources**: Disk space, memory, network connectivity
- **External Dependencies**: yt-dlp availability, network access
- **Application State**: Settings validity, history integrity

---

**For implementation details, see the [API Reference](./API.md) and [Component Guide](./COMPONENTS.md).**

_Last updated: December 2025_</content>
<parameter name="filePath">docs/getting-started/ARCHITECTURE.md
