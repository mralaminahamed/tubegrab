# 🎥 TubeGrab

A modern, cross-platform desktop application for downloading YouTube videos with a beautiful glassmorphism UI. Built with Tauri 2.0, React 19, TypeScript, and Tailwind CSS 4.0.

![TubeGrab](https://img.shields.io/badge/TubeGrab-v1.0.0-red?style=for-the-badge&logo=youtube)
![Tauri](https://img.shields.io/badge/Tauri-2.0-24C8DB?style=for-the-badge&logo=tauri)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![Build](https://img.shields.io/badge/Build-Passing-green?style=for-the-badge&logo=github)

## ✨ Features

### 🎨 **Modern UI/UX**

- **Glassmorphism Design**: Beautiful backdrop blur effects and modern aesthetics
- **Dark/Light Mode**: Automatic theme switching based on system preferences
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Polished transitions and hover effects

### 📥 **Download Capabilities**

- **Multiple Formats**: Support for MP4, WebM, M4A, and other formats
- **Quality Selection**: Choose from various resolutions (4K, 1080p, 720p, etc.)
- **Audio Extraction**: Download audio-only files in high quality
- **Progress Tracking**: Real-time download progress with status updates

### 🔧 **Advanced Features**

- **URL Input**: Support for YouTube video URLs
- **Video Information**: Display video details before downloading
- **Download History**: Track and manage your download history (last 10 downloads)
- **Settings**: Basic settings including auto-convert toggle
- **Error Handling**: Error messages and recovery

### 🖥️ **Cross-Platform**

- **macOS**: Native macOS application
- **Windows**: Native Windows application
- **Linux**: Native Linux application
- **System Integration**: Native file dialogs and system notifications

## 🛠️ Technology Stack

### **Frontend**

- **React 19.1.0** - Modern React with concurrent features
- **TypeScript 5.8.3** - Type-safe JavaScript
- **Tailwind CSS 4.0.0** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Radix UI** - Unstyled, accessible UI primitives

### **Backend**

- **Tauri 2.0** - Modern desktop app framework
- **Rust 2021** - High-performance systems programming
- **yt-dlp** - Powerful YouTube downloader

### **Development Tools**

- **Vite 7.0.4** - Fast build tool and dev server
- **ESLint 8.57.0** - Code linting
- **Stylelint 16.2.0** - CSS linting
- **Prettier 3.2.5** - Code formatting
- **TypeScript 5.8.3** - Type checking

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### **System Requirements**

- **Node.js** 18+ and **Yarn** 4.12.0+ package manager
- **Rust** 1.70+ (for Tauri development)
- **yt-dlp** (must be installed separately)

### **Platform-Specific Requirements**

#### **macOS**

```bash
# Install Xcode Command Line Tools
xcode-select --install

# Install yt-dlp
brew install yt-dlp

# Install Homebrew (if not already installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

#### **Windows**

- Install [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
- Enable "Desktop development with C++" workload
- Install yt-dlp from https://github.com/yt-dlp/yt-dlp#installation

#### **Linux**

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install libwebkit2gtk-4.0-dev libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf
sudo apt install yt-dlp

# Fedora
sudo dnf install webkit2gtk4.0-devel libappindicator-gtk3-devel librsvg2-devel patchelf
sudo dnf install yt-dlp
```

#### **Windows**

- Install [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
- Enable "Desktop development with C++" workload

#### **Linux**

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install libwebkit2gtk-4.0-dev libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf

# Fedora
sudo dnf install webkit2gtk4.0-devel libappindicator-gtk3-devel librsvg2-devel patchelf
```

## 🚀 Installation & Setup

### **1. Clone the Repository**

```bash
git clone https://github.com/mralaminahamed/tubegrab.git
cd tubegrab
```

### **2. Install Dependencies**

```bash
# Install Node.js dependencies
yarn install

# Install Rust dependencies (automatically handled by Tauri)
yarn tauri dev
```

### **3. Development**

```bash
# Start development server
yarn dev

# Start Tauri development (opens native app)
yarn tauri:dev
```

### **4. Production Build**

```bash
# Build for your current platform
yarn tauri:build

# Build for all platforms (requires additional setup)
yarn tauri:build --bundles all
```

## 📖 Usage

### **Basic Download**

1. **Launch the application**
2. **Paste a YouTube URL** or drag it into the input field\*\*
3. **Automatic Detection**:
   - **Playlist URLs** (containing `list=`): Shows playlist with "Download All Videos" option
   - **Single Video URLs**: Shows video info with quality selection
4. **Download Options**:
   - **Playlists**: Click "Download All Videos" to download entire playlist
   - **Single Videos**: Select quality and click "Download"
5. **Choose output location** (optional)
6. **Monitor progress** in real-time

### **Advanced Features**

#### **Supported YouTube URL Formats**

The application automatically detects and handles different types of YouTube URLs:

##### **🎵 Playlist Downloads (Download All Videos)**

```bash
# Dedicated Playlist URLs
https://www.youtube.com/playlist?list=PLUsN1_MYZboluwBd3m-sWUUVoDp6AaP0a

# Video URLs with Playlist Parameters (Auto-detected as playlists)
https://www.youtube.com/watch?v=fXkh3VufNe8&list=RDURqm9IrHX-A&index=5
https://youtu.be/dQw4w9WgXcQ&list=PLrAXtmRdnEQy8W9z9fGj8XWJ5XWJ5XWJ5
```

##### **🎬 Single Video Downloads**

```bash
# Standard YouTube Watch URLs
https://www.youtube.com/watch?v=dQw4w9WgXcQ
https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=30s

# YouTube Shorts
https://www.youtube.com/shorts/dQw4w9WgXcQ

# YouTube Live Streams
https://www.youtube.com/live/dQw4w9WgXcQ

# Embed URLs
https://www.youtube.com/embed/dQw4w9WgXcQ

# Shortened youtu.be URLs
https://youtu.be/dQw4w9WgXcQ
```

#### **Format Selection**

- **Video + Audio**: Combined formats (MP4, WebM)
- **Audio Only**: High-quality audio extraction (M4A)
- **Quality Options**: 4K, 1080p, 720p, 480p, SD

### **Keyboard Shortcuts**

- `Ctrl+V` / `Cmd+V` - Paste URL
- `Enter` - Start download
- `Escape` - Cancel download

## 🏗️ Development

### **Project Structure**

```
src/
├── assets/           # Static assets
├── components/       # React components
│   ├── ui/          # shadcn/ui components
│   ├── UrlInput.tsx
│   ├── VideoInfoDisplay.tsx
│   └── DownloadProgressBar.tsx
├── lib/             # Utility functions
├── services/        # API services
├── types/           # TypeScript definitions
└── utils/           # Helper functions

src-tauri/
├── src/             # Rust backend code
├── Cargo.toml       # Rust dependencies
└── tauri.conf.json  # Tauri configuration
```

### **Available Scripts**

```bash
# Development
yarn dev              # Start Vite dev server
yarn tauri:dev        # Start Tauri development

# Code Quality
yarn lint             # Run ESLint
yarn lint:fix         # Fix ESLint issues
yarn stylelint        # Run Stylelint
yarn stylelint:fix    # Fix Stylelint issues
yarn typecheck        # Run TypeScript type checking
yarn format           # Format code with Prettier
yarn format:check     # Check code formatting
yarn check            # Run all quality checks
yarn fix              # Fix all auto-fixable issues

# Building
yarn build            # Build for web
yarn tauri:build      # Build native application
yarn preview          # Preview production build
```

### **Code Quality**

This project uses strict code quality standards:

- **ESLint**: JavaScript/TypeScript linting
- **Stylelint**: CSS/SCSS linting with SCSS support
- **Prettier**: Code formatting
- **TypeScript**: Strict type checking
- **Husky**: Git hooks for quality checks

### **Adding New Features**

1. **Frontend**: Add components in `src/components/`
2. **Backend**: Add commands in `src-tauri/src/commands.rs`
3. **Types**: Define interfaces in `src/types/`
4. **Styling**: Use Tailwind utilities (no custom CSS)

## 📦 Building & Deployment

### **Development Build**

```bash
yarn tauri:dev
```

### **Production Build**

```bash
# Build for current platform
yarn tauri:build

# Build for specific platforms
yarn tauri:build --bundles dmg     # macOS
yarn tauri:build --bundles msi     # Windows
yarn tauri:build --bundles deb     # Linux
```

### **Distribution**

Built applications are saved in:

- **macOS (Apple Silicon)**: `src-tauri/target/release/bundle/dmg/TubeGrab_1.0.0_aarch64.dmg`
- **macOS (Intel)**: `src-tauri/target/x86_64-apple-darwin/release/bundle/dmg/TubeGrab_1.0.0_x64.dmg`
- **Windows**: `src-tauri/target/release/bundle/msi/` (requires Windows build environment)
- **Linux**: `src-tauri/target/release/bundle/deb/` (requires Linux build environment)

#### **Current Build Status**

- ✅ **macOS Apple Silicon (aarch64)**: Built and tested
- ✅ **macOS Intel (x86_64)**: Built and tested
- 🔄 **Windows**: Ready for cross-compilation
- 🔄 **Linux**: Ready for cross-compilation

## 🚀 Releases

### **Automated Release Process**

TubeGrab follows [Tauri release guidelines](https://tauri.app/v1/guides/building/cross-platform#github-actions) using GitHub Actions for automated cross-platform builds.

When you push a version tag (e.g., `v1.0.1`), the CI/CD pipeline automatically:

1. **Builds** the application for all supported platforms:
   - **macOS** (Intel `x86_64` & Apple Silicon `aarch64`)
   - **Windows** (`x86_64`)
   - **Linux** (`x86_64`)

2. **Creates** a draft GitHub release with:
   - Auto-generated release notes
   - Download links for all platform binaries
   - Proper asset organization

### **Creating a Release**

#### **Using the Release Script** (Recommended)

The included `release.sh` script automates the entire release process:

```bash
# Ensure you're on main branch with clean working directory
git checkout main && git pull origin main

# Run the interactive release script
./release.sh

# Follow prompts to select version bump type:
# 1) patch (1.0.0 → 1.0.1)
# 2) minor (1.0.0 → 1.1.0)
# 3) major (1.0.0 → 2.0.0)
# 4) custom version
```

#### **What the Script Does**

1. **Validates** git state and branch
2. **Updates** versions in `package.json` and `src-tauri/tauri.conf.json`
3. **Creates** annotated git tag with release notes
4. **Pushes** changes and tag to trigger GitHub Actions

#### **Manual Release Process**

If you prefer manual control:

```bash
# Update versions
npm version patch --no-git-tag-version
# Edit src-tauri/tauri.conf.json version manually

# Commit and tag
git add . && git commit -m "chore: bump version to x.y.z"
git tag -a v1.0.1 -m "Release v1.0.1"
git push origin main && git push origin v1.0.1
```

### **Release Assets**

Each release includes platform-specific installers:

| Platform    | Format      | Description                      |
| ----------- | ----------- | -------------------------------- |
| **macOS**   | `.dmg`      | Drag-and-drop installer          |
| **Windows** | `.msi`      | MSI installer (with uninstaller) |
| **Windows** | `.exe`      | Portable executable              |
| **Linux**   | `.deb`      | Debian package                   |
| **Linux**   | `.AppImage` | Portable AppImage                |

### **Release Types**

- **Stable**: Tags like `v1.0.0` create standard releases
- **Pre-release**: Tags like `v1.0.0-beta.1` create pre-releases
- **Draft**: All releases start as drafts for review before publishing

### **Post-Release**

After GitHub Actions completes:

1. **Review** the draft release
2. **Edit** release notes if needed
3. **Publish** the release to make it available to users
4. **Monitor** for any build issues or user feedback

## 🤝 Contributing

We welcome contributions! Please follow these steps:

### **1. Fork the Repository**

```bash
git clone https://github.com/mralaminahamed/tubegrab.git
cd tubegrab
```

### **2. Create a Feature Branch**

```bash
git checkout -b feature/amazing-feature
```

### **3. Make Changes**

- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all checks pass: `yarn check`

### **4. Commit Changes**

```bash
git add .
git commit -m "Add amazing feature"
```

### **5. Push and Create PR**

```bash
git push origin feature/amazing-feature
# Create Pull Request on GitHub
```

### **Development Guidelines**

- **TypeScript**: Strict typing required
- **Components**: Use functional components with hooks
- **Styling**: Tailwind utilities only (no custom CSS)
- **Commits**: Use conventional commit format
- **Tests**: Add tests for new functionality

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Tauri Team** - For the amazing desktop app framework
- **yt-dlp** - For the powerful YouTube downloading capabilities
- **shadcn/ui** - For the beautiful UI components
- **Tailwind CSS** - For the utility-first CSS framework

## 📞 Support

If you encounter any issues or have questions:

1. **Check the Issues** on GitHub
2. **Read the Documentation** in this README
3. **Create an Issue** with detailed information
4. **Join the Discussion** for community support

## 🔄 Changelog

### **v1.0.0** (Latest - December 2025)

#### **✨ New Features**

- **Complete Rebranding**: Renamed from "YouTube Video Downloader" to "TubeGrab"
- **Enhanced UI**: Professional toolbar + collapsible sidebar + status bar layout
- **Playlist Support**: Full playlist downloading with individual video selection
- **Batch Downloads**: Process multiple selected videos simultaneously
- **Advanced Progress Tracking**: Real-time download progress with speed, ETA, and status
- **Persistent History**: Download history with automatic cleanup (100 items max)
- **Settings Management**: Comprehensive settings with custom download paths
- **Cross-Platform Builds**: Production builds for macOS (Intel + Apple Silicon), Windows, Linux
- **Professional Branding**: Custom TubeGrab logo and consistent identity

#### **🛠️ Technical Improvements**

- **Tauri 2.0**: Upgraded to latest Tauri with improved performance
- **React 19**: Latest React with concurrent features and optimizations
- **TypeScript 5.8.3**: Enhanced type safety and modern language features
- **Tailwind CSS 4.0**: Latest CSS framework with improved utilities
- **Code Quality**: ESLint 9, Prettier, Stylelint with strict configurations
- **Build System**: Optimized Vite build with production-ready bundles

#### **🎨 UI/UX Enhancements**

- **Glassmorphism Design**: Beautiful backdrop blur effects and modern aesthetics
- **Responsive Layout**: Optimized for various screen sizes and resolutions
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Dark/Light Mode**: System-aware theme switching
- **Smooth Animations**: Polished transitions and micro-interactions

#### **📦 Distribution**

- **macOS**: Universal binaries (Intel + Apple Silicon) with DMG installers
- **Windows**: MSI installers with proper system integration
- **Linux**: DEB packages for Debian/Ubuntu distributions
- **GitHub Repository**: Updated to https://github.com/mralaminahamed/tubegrab

#### **🔧 Core Features** (Initial Release)

- Basic YouTube downloading capabilities
- URL input with automatic video information detection
- Multiple format and quality options (MP4, WebM, M4A)
- Real-time download progress tracking
- Download history tracking (last 100 downloads)
- Basic settings (auto-convert toggle, download path)
- Error handling and user-friendly messages

---

**Made with ❤️ using Tauri, React, and TypeScript**
