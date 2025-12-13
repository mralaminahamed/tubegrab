# Frontend Development Guide

This guide covers React/TypeScript development practices and patterns used in TubeGrab's frontend.

## 📋 Table of Contents

- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Component Patterns](#component-patterns)
- [State Management](#state-management)
- [Styling Guidelines](#styling-guidelines)
- [Performance Optimization](#performance-optimization)
- [Testing](#testing)
- [Code Quality](#code-quality)

## 🛠️ Technology Stack

### Core Technologies

- **React 19.1.0** - Modern React with concurrent features
- **TypeScript 5.8.3** - Type-safe JavaScript with strict checking
- **Tailwind CSS 4.0.0** - Utility-first CSS framework
- **Vite 7.0.4** - Fast build tool and development server

### UI Libraries

- **shadcn/ui** - Accessible, customizable UI components
- **Radix UI** - Unstyled, accessible UI primitives
- **Lucide React** - Beautiful, consistent icon library

### Development Tools

- **ESLint 8.57.0** - Code linting with React and TypeScript rules
- **Prettier 3.2.5** - Code formatting
- **Stylelint 16.2.0** - CSS/SCSS linting
- **TypeScript Compiler** - Type checking

## 📁 Project Structure

```
src/
├── components/               # React components
│   ├── ui/                  # shadcn/ui components (don't modify)
│   ├── App.tsx              # Root component
│   ├── UrlInput.tsx         # URL input and validation
│   ├── VideoInfoDisplay.tsx # Video information display
│   ├── PlaylistDisplay.tsx  # Playlist management
│   ├── Sidebar.tsx          # Navigation and history
│   ├── Toolbar.tsx          # Application toolbar
│   └── index.ts             # Component exports
├── lib/                     # Utilities and helpers
│   └── utils.ts             # General utilities (cn, etc.)
├── services/                # External service integrations
│   └── youtubeService.ts    # Tauri API calls
├── types/                   # TypeScript type definitions
│   └── index.ts             # All type definitions
└── utils/                   # Helper functions
    └── helpers.ts           # Pure utility functions
```

## 🧩 Component Patterns

### Functional Components with Hooks

**Always use functional components:**

```tsx
// ✅ Good
const VideoCard = ({ video, onSelect }) => {
  const [isSelected, setIsSelected] = useState(false);

  return <div className={cn('card', { selected: isSelected })}>{/* component JSX */}</div>;
};

// ❌ Avoid
class VideoCard extends React.Component {
  // class components are not used
}
```

### Component Props Interface

**Define clear prop interfaces:**

```tsx
interface VideoCardProps {
  video: VideoInfo;
  isSelected?: boolean;
  onSelect: (videoId: string) => void;
  className?: string;
}

const VideoCard: React.FC<VideoCardProps> = ({
  video,
  isSelected = false,
  onSelect,
  className,
}) => {
  // component implementation
};
```

### Component Composition

**Use composition over complex props:**

```tsx
// ✅ Good - Composable
const VideoList = ({ videos, renderItem }) => (
  <div className="video-list">{videos.map(video => renderItem(video))}</div>
);

// Usage
<VideoList videos={videos} renderItem={video => <VideoCard key={video.id} video={video} />} />;

// ❌ Avoid - Overly complex props
const VideoList = ({ videos, showThumbnails, showDescriptions, onVideoSelect }) => {
  // complex logic based on many boolean props
};
```

### Custom Hooks

**Extract reusable logic into custom hooks:**

```tsx
// hooks/useDownload.ts
const useDownload = () => {
  const [progress, setProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);

  const startDownload = async (videoId: string) => {
    setIsDownloading(true);
    try {
      await YoutubeService.downloadVideo(videoId);
      // handle progress updates
    } finally {
      setIsDownloading(false);
    }
  };

  return { progress, isDownloading, startDownload };
};

// Usage in component
const VideoCard = ({ video }) => {
  const { progress, isDownloading, startDownload } = useDownload();

  return (
    <div>
      <button onClick={() => startDownload(video.id)} disabled={isDownloading}>
        {isDownloading ? `Downloading... ${progress}%` : 'Download'}
      </button>
    </div>
  );
};
```

## 📊 State Management

### Local Component State

**Use useState for component-specific state:**

```tsx
const VideoFilter = () => {
  const [selectedQuality, setSelectedQuality] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Component logic
};
```

### Global Application State

**Use React Context for app-wide state:**

```tsx
// contexts/AppContext.tsx
interface AppContextType {
  settings: AppSettings;
  updateSettings: (settings: AppSettings) => void;
  downloadHistory: DownloadHistoryItem[];
  addToHistory: (item: DownloadHistoryItem) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }) => {
  const [settings, setSettings] = useState(defaultSettings);
  const [downloadHistory, setDownloadHistory] = useState([]);

  // Context logic

  return (
    <AppContext.Provider value={{ settings, updateSettings, downloadHistory, addToHistory }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook for using context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
```

### Server State Management

**Handle async operations properly:**

```tsx
const useVideoInfo = (url: string) => {
  const [videoInfo, setVideoInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchVideoInfo = async () => {
    setLoading(true);
    setError(null);

    try {
      const info = await YoutubeService.getVideoInfo(url);
      setVideoInfo(info);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (url) {
      fetchVideoInfo();
    }
  }, [url]);

  return { videoInfo, loading, error, refetch: fetchVideoInfo };
};
```

## 🎨 Styling Guidelines

### Tailwind CSS Usage

**Use utility classes, avoid custom CSS:**

```tsx
// ✅ Good
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
  <h3 className="text-lg font-semibold text-gray-900">Title</h3>
  <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
    Action
  </button>
</div>

// ❌ Avoid
<div className="custom-card">
  {/* Requires custom CSS */}
</div>
```

### Responsive Design

**Use responsive utilities:**

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Responsive grid */}
</div>

<div className="text-sm md:text-base lg:text-lg">
  {/* Responsive text sizing */}
</div>
```

### Dark Mode Support

**Always include dark mode variants:**

```tsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700">
  {/* Content */}
</div>
```

### Component Variants

**Use conditional classes for variants:**

```tsx
const Button = ({ variant = 'primary', size = 'md', children }) => {
  const baseClasses = 'rounded font-medium transition-colors focus:outline-none focus:ring-2';

  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900 focus:ring-gray-500',
    danger: 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return <button className={cn(baseClasses, variants[variant], sizes[size])}>{children}</button>;
};
```

## ⚡ Performance Optimization

### React.memo for Expensive Components

```tsx
const VideoCard = React.memo(({ video, onSelect }) => {
  console.log('VideoCard rendered'); // Should not log on every render
  return <div>{video.title}</div>;
});
```

### useMemo for Expensive Calculations

```tsx
const VideoList = ({ videos, filter }) => {
  const filteredVideos = useMemo(() => {
    return videos.filter(video => {
      // Expensive filtering logic
      return video.title.toLowerCase().includes(filter.toLowerCase());
    });
  }, [videos, filter]);

  return (
    <div>
      {filteredVideos.map(video => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
};
```

### useCallback for Event Handlers

```tsx
const VideoList = ({ videos, onVideoSelect }) => {
  const handleVideoClick = useCallback(
    videoId => {
      onVideoSelect(videoId);
    },
    [onVideoSelect]
  );

  return (
    <div>
      {videos.map(video => (
        <VideoCard key={video.id} video={video} onClick={handleVideoClick} />
      ))}
    </div>
  );
};
```

### Code Splitting

```tsx
// Lazy load heavy components
const PlaylistDisplay = lazy(() => import('./PlaylistDisplay'));

const App = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <PlaylistDisplay />
  </Suspense>
);
```

## 🧪 Testing

### Unit Tests

**Test pure functions and utilities:**

```tsx
// utils/formatDuration.test.ts
import { formatDuration } from './formatDuration';

describe('formatDuration', () => {
  it('formats seconds correctly', () => {
    expect(formatDuration(65)).toBe('1:05');
    expect(formatDuration(3661)).toBe('1:01:01');
  });

  it('handles edge cases', () => {
    expect(formatDuration(0)).toBe('0:00');
    expect(formatDuration(59)).toBe('0:59');
  });
});
```

### Component Tests

**Test component behavior:**

```tsx
// components/VideoCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { VideoCard } from './VideoCard';

const mockVideo = {
  id: 'test-id',
  title: 'Test Video',
  duration: 300,
  thumbnail: 'test.jpg',
};

describe('VideoCard', () => {
  it('renders video information', () => {
    render(<VideoCard video={mockVideo} onSelect={() => {}} />);

    expect(screen.getByText('Test Video')).toBeInTheDocument();
    expect(screen.getByText('5:00')).toBeInTheDocument();
  });

  it('calls onSelect when clicked', () => {
    const mockOnSelect = jest.fn();
    render(<VideoCard video={mockVideo} onSelect={mockOnSelect} />);

    fireEvent.click(screen.getByRole('button'));
    expect(mockOnSelect).toHaveBeenCalledWith('test-id');
  });
});
```

### Integration Tests

**Test component interactions:**

```tsx
// components/__tests__/VideoList.integration.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { VideoList } from '../VideoList';

describe('VideoList Integration', () => {
  it('loads and displays videos', async () => {
    render(<VideoList />);

    await waitFor(() => {
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    await waitFor(
      () => {
        expect(screen.getByText('Video Title')).toBeInTheDocument();
      },
      { timeout: 3000 }
    );
  });
});
```

## 📏 Code Quality

### TypeScript Best Practices

**Use strict typing:**

```tsx
// ✅ Good
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

const createUser = (data: Omit<User, 'id' | 'createdAt'>): User => {
  return {
    ...data,
    id: generateId(),
    createdAt: new Date(),
  };
};

// ❌ Avoid
const createUser = data => {
  return {
    ...data,
    id: Math.random().toString(),
    createdAt: new Date(),
  };
};
```

### Error Handling

**Handle errors gracefully:**

```tsx
const VideoFetcher = () => {
  const [error, setError] = useState<string | null>(null);

  const fetchVideo = async (url: string) => {
    try {
      setError(null);
      const video = await YoutubeService.getVideoInfo(url);
      // handle success
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
    }
  };

  if (error) {
    return <ErrorMessage message={error} onRetry={() => fetchVideo(url)} />;
  }

  return <VideoDisplay video={video} />;
};
```

### Accessibility

**Follow accessibility guidelines:**

```tsx
// ✅ Good
<button
  aria-label="Download video"
  disabled={isDownloading}
  className="btn-primary"
>
  {isDownloading ? 'Downloading...' : 'Download'}
</button>

// ✅ Good - Form inputs
<label htmlFor="video-url">YouTube URL</label>
<input
  id="video-url"
  type="url"
  placeholder="https://youtu.be/..."
  aria-describedby="url-help"
/>
<span id="url-help">Paste a YouTube video URL to get started</span>
```

### Naming Conventions

**Follow consistent naming:**

```tsx
// Components: PascalCase
const VideoCard = () => {};

// Functions: camelCase
const formatDuration = () => {};

// Files: kebab-case
// video-card.tsx, format-duration.ts

// Types: PascalCase
interface VideoInfo {}

// Enums: PascalCase
enum DownloadStatus {}

// Constants: SCREAMING_SNAKE_CASE
const MAX_DOWNLOADS = 5;
```

---

**For backend development patterns, see the [Backend Guide](backend.md).**

_Last updated: December 2025_
