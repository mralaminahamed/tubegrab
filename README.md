# 🎥 TubeGrab

<div align="center">
  <img src="app-icon.svg" alt="TubeGrab Logo" width="120" height="120" />

  <h1 style="font-size: 2.5rem; font-weight: bold; margin: 1rem 0; color: #1f2937;">
    TubeGrab
  </h1>

  <p style="font-size: 1.25rem; color: #6b7280; margin-bottom: 2rem; max-width: 600px;">
    A modern, cross-platform desktop application for downloading YouTube videos with a beautiful glassmorphism UI.
  </p>

  <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-bottom: 2rem;">
    <a href="#installation--setup" style="background: linear-gradient(135deg, #dc2626, #b91c1c); color: white; padding: 0.75rem 1.5rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600; transition: transform 0.2s;">
      🚀 Get Started
    </a>
    <a href="docs/users/guide.md" style="background: #f3f4f6; color: #374151; padding: 0.75rem 1.5rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600; border: 1px solid #d1d5db; transition: background-color 0.2s;">
      📖 User Guide
    </a>
    <a href="https://github.com/mralaminahamed/tubegrab/releases" style="background: #10b981; color: white; padding: 0.75rem 1.5rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600; transition: transform 0.2s;">
      ⬇️ Download
    </a>
  </div>

  <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; justify-content: center; margin-bottom: 2rem;">
    ![TubeGrab](https://img.shields.io/badge/TubeGrab-v1.0.0-red?style=for-the-badge&logo=youtube)
    ![Tauri](https://img.shields.io/badge/Tauri-2.0-24C8DB?style=for-the-badge&logo=tauri)
    ![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)
    ![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript)
    ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0.0-38B2AC?style=for-the-badge&logo=tailwind-css)
    ![Build](https://img.shields.io/badge/Build-Passing-green?style=for-the-badge&logo=github)
  </div>

  <div style="background: linear-gradient(135deg, #f8fafc, #e2e8f0); border: 1px solid #cbd5e1; border-radius: 0.75rem; padding: 1.5rem; margin-bottom: 2rem; max-width: 500px;">
    <h3 style="font-size: 1.125rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">✨ Key Highlights</h3>
    <ul style="list-style: none; padding: 0; margin: 0; color: #4b5563;">
      <li style="margin-bottom: 0.25rem;">🎬 Download videos in any quality (4K, 1080p, 720p)</li>
      <li style="margin-bottom: 0.25rem;">📋 Full playlist support with batch downloads</li>
      <li style="margin-bottom: 0.25rem;">🎵 Extract audio in high quality (MP3, M4A)</li>
      <li style="margin-bottom: 0.25rem;">🖥️ Cross-platform: macOS, Windows, Linux</li>
      <li>🎨 Beautiful glassmorphism UI with dark mode</li>
    </ul>
  </div>
</div>

## 📚 Documentation

- **[User Guide](docs/users/guide.md)** - Complete usage instructions
- **[Developer Docs](docs/developers/)** - Technical documentation
- **[Setup Guide](docs/getting-started/setup.md)** - Development environment
- **[Contributing](docs/CONTRIBUTING.md)** - How to contribute
- **[Troubleshooting](docs/users/troubleshooting.md)** - Common issues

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

For complete usage instructions, see our comprehensive **[User Guide](docs/users/guide.md)**.

### **Quick Start**

1. **Launch the application**
2. **Paste a YouTube URL** or drag it into the input field
3. **Automatic Detection**:
   - **Playlist URLs** (containing `list=`): Shows playlist with "Download All Videos" option
   - **Single Video URLs**: Shows video info with quality selection
4. **Download Options**:
   - **Playlists**: Click "Download All Videos" to download entire playlist
   - **Single Videos**: Select quality and click "Download"
5. **Choose output location** (optional)
6. **Monitor progress** in real-time

### **Supported Content**

- **Single Videos**: All YouTube video formats and qualities
- **Playlists**: Full playlist support with selective downloads
- **Audio Extraction**: High-quality audio downloads
- **Live Streams**: Download live stream recordings

### **Advanced Features**

#### **Format Selection**

- **Video + Audio**: Combined formats (MP4, WebM)
- **Audio Only**: High-quality audio extraction (M4A, MP3)
- **Quality Options**: 4K, 1080p, 720p, 480p, SD

#### **Keyboard Shortcuts**

- `Ctrl+V` / `Cmd+V` - Paste URL
- `Enter` - Start download
- `Escape` - Cancel current operation
- `Ctrl+,` / `Cmd+,` - Open settings

📖 **[Complete User Guide](docs/users/guide.md)** | ❓ **[FAQ](docs/users/faq.md)** | 🔧 **[Troubleshooting](docs/users/troubleshooting.md)**

## 🏗️ Development

For complete development documentation, see our **[Developer Guide](docs/developers/)**.

### **Quick Development Setup**

1. **Environment Setup**: Follow our **[Setup Guide](docs/getting-started/setup.md)**
2. **Architecture Overview**: Read the **[Architecture Guide](docs/getting-started/architecture.md)**
3. **Start Developing**: Check the **[Developer Index](docs/developers/index.md)**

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

### **Technology Stack**

- **Frontend**: React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Tauri 2.0, Rust, yt-dlp
- **Quality**: ESLint, Prettier, Stylelint, TypeScript

📚 **[Complete Developer Documentation](docs/developers/)** | 🚀 **[Setup Guide](docs/getting-started/setup.md)** | 🏛️ **[Architecture](docs/getting-started/architecture.md)**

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

We welcome contributions! Please see our **[Contributing Guide](docs/CONTRIBUTING.md)** for detailed instructions.

### **Quick Start for Contributors**

1. **Read the Guide**: **[Contributing Guide](docs/CONTRIBUTING.md)**
2. **Setup Environment**: **[Setup Guide](docs/getting-started/setup.md)**
3. **Follow Guidelines**: Check our **[Code of Conduct](docs/code_of_conduct.md)**
4. **Submit PR**: Use our detailed contribution process

### **Development Guidelines**

- **TypeScript**: Strict typing required
- **Components**: Use functional components with hooks
- **Styling**: Tailwind utilities only (no custom CSS)
- **Commits**: Use conventional commit format
- **Tests**: Add tests for new functionality

📋 **[Contributing Guide](docs/CONTRIBUTING.md)** | 🤝 **[Code of Conduct](docs/code_of_conduct.md)** | 🚀 **[Release Process](docs/release_process.md)**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Tauri Team** - For the amazing desktop app framework
- **yt-dlp** - For the powerful YouTube downloading capabilities
- **shadcn/ui** - For the beautiful UI components
- **Tailwind CSS** - For the utility-first CSS framework

## 📞 Support

If you encounter any issues or have questions:

### **User Support**

- 📖 **[User Guide](docs/users/guide.md)** - Complete usage instructions
- ❓ **[FAQ](docs/users/faq.md)** - Frequently asked questions
- 🔧 **[Troubleshooting](docs/users/troubleshooting.md)** - Common issues and solutions

### **Developer Support**

- 📚 **[Developer Docs](docs/developers/)** - Technical documentation
- 🚀 **[Setup Guide](docs/getting-started/setup.md)** - Development environment
- 🏛️ **[Architecture](docs/getting-started/architecture.md)** - System design

### **Community**

- 🐛 **[GitHub Issues](https://github.com/mralaminahamed/tubegrab/issues)** - Bug reports and feature requests
- 💬 **[GitHub Discussions](https://github.com/mralaminahamed/tubegrab/discussions)** - Community support
- 📋 **[Contributing](docs/CONTRIBUTING.md)** - How to contribute

### **Getting Help**

1. **Check Documentation** - Search our comprehensive docs first
2. **Search Issues** - Look for existing solutions
3. **Create Issue** - Provide detailed information for new problems
4. **Community Discussion** - Ask the community for help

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
