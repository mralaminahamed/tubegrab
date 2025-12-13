# TubeGrab User Guide

Welcome to TubeGrab! This comprehensive guide will help you get the most out of your YouTube video downloader.

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Supported Content](#-supported-content)
- [Downloading Videos](#-downloading-videos)
- [Downloading Playlists](#-downloading-playlists)
- [Quality Selection](#-quality-selection)
- [Download History](#-download-history)
- [Settings](#-settings)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Troubleshooting](#-troubleshooting)

## 🚀 Quick Start

### First Launch

1. **Download and Install** TubeGrab from our [releases page](https://github.com/mralaminahamed/tubegrab/releases)
2. **Launch the Application** - TubeGrab will open with a clean, modern interface
3. **Configure Settings** (optional) - Set your preferred download location and quality

### Your First Download

1. **Copy a YouTube URL** from your browser
2. **Paste it** into TubeGrab's input field (or drag & drop)
3. **Wait for detection** - TubeGrab automatically identifies video/playlist content
4. **Choose quality** - Select your preferred format and resolution
5. **Click Download** - Monitor progress in real-time

## 🎯 Supported Content

TubeGrab supports various YouTube content types:

### Single Videos

- Regular YouTube videos (`youtube.com/watch?v=...`)
- YouTube Shorts (`youtube.com/shorts/...`)
- Live streams (`youtube.com/live/...`)
- Embedded videos (`youtube.com/embed/...`)
- Shortened URLs (`youtu.be/...`)

### Playlists

- Public playlists (`youtube.com/playlist?list=...`)
- User-created playlists
- Mix playlists
- Channel uploads

### Audio Extraction

- MP3 audio files from any video
- High-quality audio preservation
- Automatic format conversion

## 📥 Downloading Videos

### Step-by-Step Process

1. **Input URL**
   - Paste any YouTube URL in the input field
   - Or drag & drop URLs/text files containing URLs
   - TubeGrab automatically detects content type

2. **Video Information**
   - View thumbnail, title, and uploader
   - See view count and upload date
   - Read video description (truncated if long)

3. **Quality Selection**
   - Choose from available formats (MP4, WebM, etc.)
   - Select resolution (4K, 1080p, 720p, etc.)
   - Option for audio-only extraction

4. **Download Location**
   - Uses default system Downloads folder
   - Or custom path set in Settings
   - Progress shown in status bar

### Format Options

| Format | Description   | Best For                        |
| ------ | ------------- | ------------------------------- |
| MP4    | Video + Audio | General use, wide compatibility |
| WebM   | Video + Audio | Modern browsers, smaller files  |
| M4A    | Audio Only    | Music, podcasts                 |
| MP3    | Audio Only    | Legacy devices, smaller files   |

## 📋 Downloading Playlists

### Playlist Detection

TubeGrab automatically detects playlist URLs:

- Dedicated playlist URLs: `youtube.com/playlist?list=...`
- Video URLs with playlist parameters: `youtube.com/watch?v=...&list=...`

### Batch Download Options

1. **Download All Videos**
   - Downloads entire playlist at once
   - Maintains original quality preferences
   - Shows progress for each video

2. **Selective Download**
   - View all videos in playlist
   - Select individual videos to download
   - Choose different qualities per video

### Playlist Management

- **Progress Tracking**: See download status for each video
- **Error Handling**: Continues with remaining videos if one fails
- **Resume Capability**: Can resume interrupted playlist downloads

## 🎬 Quality Selection

### Available Resolutions

- **4K (2160p)**: Ultra-high definition
- **1080p**: Full HD
- **720p**: HD
- **480p**: Standard definition
- **360p**: Low quality (smaller files)

### Quality Presets

Use the quality filter buttons for quick selection:

- **All**: Show all available formats
- **4K**: Filter to 4K options only
- **1080p**: Filter to 1080p options only
- **720p**: Filter to 720p options only
- **480p**: Filter to 480p options only
- **SD**: Filter to standard definition
- **Audio**: Show audio-only formats

### Smart Recommendations

TubeGrab prioritizes formats based on:

- **Compatibility**: MP4 for widest device support
- **Quality**: Highest available resolution
- **File Size**: Balanced quality-to-size ratio

## 📚 Download History

### Viewing History

- **Sidebar Access**: Click the History section in the sidebar
- **Recent Downloads**: Shows last 100 downloads
- **Status Indicators**: Completed, failed, or cancelled downloads

### History Management

- **Clear History**: Remove all download records
- **Individual Items**: Click items to copy URLs to clipboard
- **Automatic Cleanup**: Maintains only recent downloads

### History Information

Each history item shows:

- Video title and thumbnail
- Download timestamp
- Success/failure status
- Original YouTube URL

## ⚙️ Settings

### Download Preferences

- **Download Path**: Set custom download location
- **Preferred Quality**: Default video quality selection
- **Auto Convert**: Automatically convert WebM to MP4

### Application Settings

- **Theme**: Automatic dark/light mode switching
- **Notifications**: Download completion alerts
- **History Size**: Number of downloads to keep in history

### Accessing Settings

1. Click the **Settings** button in the toolbar
2. Or use keyboard shortcut: `Ctrl+,` (or `Cmd+,` on Mac)
3. Modify preferences as needed
4. Click **Save Settings** to apply changes

## ⌨️ Keyboard Shortcuts

| Shortcut           | Action                     | Platform |
| ------------------ | -------------------------- | -------- |
| `Ctrl+V` / `Cmd+V` | Paste URL                  | All      |
| `Enter`            | Start download             | All      |
| `Escape`           | Cancel current operation   | All      |
| `Ctrl+,` / `Cmd+,` | Open settings              | All      |
| `Ctrl+N`           | New download (clear input) | All      |
| `Ctrl+O`           | Open downloads folder      | All      |
| `Ctrl+R`           | Clear/refresh              | All      |
| `Ctrl+Q`           | Quit application           | All      |

## 🔧 Troubleshooting

### Common Issues

#### "Failed to start download"

- **Cause**: Invalid URL or network issues
- **Solution**: Verify URL is accessible and try again

#### "Download path not configured"

- **Cause**: No download location set
- **Solution**: Go to Settings and set a download path

#### "Concurrent download limit reached"

- **Cause**: Another download is in progress
- **Solution**: Wait for current download to complete

#### "Video unavailable"

- **Cause**: Video is private, deleted, or region-restricted
- **Solution**: Verify video is publicly accessible

### Network Issues

- **Slow downloads**: Check internet connection
- **Connection timeouts**: Try different quality or retry later
- **Geographic restrictions**: Some content may not be available in your region

### File System Issues

- **Permission denied**: Check write permissions for download folder
- **Disk space**: Ensure sufficient storage space
- **File conflicts**: Avoid downloading to folders with existing files

### Performance Tips

- **Large playlists**: Download in smaller batches
- **High quality**: May take longer to download
- **Multiple downloads**: Avoid concurrent downloads for best performance

## 📞 Getting Help

### Support Resources

1. **Documentation**: Check this user guide first
2. **GitHub Issues**: Search existing issues or create new ones
3. **Community Discussions**: Join conversations on GitHub
4. **Release Notes**: Check changelog for recent fixes

### Reporting Issues

When reporting problems, please include:

- **TubeGrab version** and platform
- **YouTube URL** (if applicable)
- **Error messages** (screenshots welcome)
- **Steps to reproduce** the issue
- **Expected vs actual behavior**

### Feature Requests

We welcome suggestions! Please:

- Check if the feature already exists
- Search existing feature requests
- Provide detailed use case and benefits
- Consider implementation complexity

## 🔄 Updates

### Checking for Updates

TubeGrab checks for updates automatically. You can also:

- Visit our [GitHub releases page](https://github.com/mralaminahamed/tubegrab/releases)
- Enable auto-update notifications in settings

### Update Process

1. **Download** the latest version
2. **Install** over your existing installation
3. **Settings preserved** - your preferences remain intact
4. **Check changelog** for new features and fixes

## 📋 System Requirements

### Minimum Requirements

- **OS**: Windows 10+, macOS 10.15+, Ubuntu 18.04+
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 500MB free space + space for downloads
- **Network**: Stable internet connection

### Recommended Specifications

- **OS**: Latest versions of supported platforms
- **RAM**: 8GB or more
- **Storage**: SSD for faster downloads
- **Network**: High-speed broadband connection

---

**Need more help?** Visit our [GitHub repository](https://github.com/mralaminahamed/tubegrab) or create an issue.

_Last updated: December 2025_</content>
<parameter name="filePath">docs/users/GUIDE.md
