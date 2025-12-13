# 🎥 TubeGrab

<p align="center">
  <img alt="TubeGrab" src="https://img.shields.io/badge/TubeGrab-v1.0.0-red?style=for-the-badge&logo=youtube" />
  <img alt="Tauri" src="https://img.shields.io/badge/Tauri-2.0-24C8DB?style=for-the-badge&logo=tauri" />
  <img alt="React" src="https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4.1.18-38B2AC?style=for-the-badge&logo=tailwind-css" />
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-≥18.0.0-339933?style=for-the-badge&logo=node.js" />
  <img alt="Yarn" src="https://img.shields.io/badge/Yarn-≥4.0.0-2C8EBB?style=for-the-badge&logo=yarn" />
  <img alt="License" src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensource" />
  <img alt="Build" src="https://img.shields.io/badge/Build-Passing-green?style=for-the-badge&logo=github" />
</p>

<div align="center">

  <img src="app-icon.svg" alt="TubeGrab Logo" width="120" height="120" />

  <h1 style="font-size: 2.5rem; font-weight: bold; margin: 1rem 0; color: #1f2937;">
    TubeGrab
  </h1>

  <p style="font-size: 1.25rem; color: #6b7280; margin-bottom: 2rem; max-width: 600px;">
    A modern, cross-platform desktop application for downloading YouTube videos with a beautiful glassmorphism UI.
  </p>

  <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-bottom: 2rem;">
    <a href="#quick-start" style="background: linear-gradient(135deg, #dc2626, #b91c1c); color: white; padding: 0.75rem 1.5rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600; transition: transform 0.2s;">
      🚀 Get Started
    </a>
    <a href="docs/users/guide.md" style="background: #f3f4f6; color: #374151; padding: 0.75rem 1.5rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600; border: 1px solid #d1d5db; transition: background-color 0.2s;">
      📖 User Guide
    </a>
    <a href="https://github.com/mralaminahamed/tubegrab/releases" style="background: #10b981; color: white; padding: 0.75rem 1.5rem; border-radius: 0.5rem; text-decoration: none; font-weight: 600; transition: transform 0.2s;">
      ⬇️ Download
    </a>
  </div>

</div>

## ✨ Features

### 🎬 **Powerful Download Capabilities**

- **High-Quality Video Downloads**: Support for all resolutions (4K, 1080p, 720p, 480p, SD)
- **Complete Playlist Support**: Batch downloads with selective video picking
- **Audio Extraction**: Convert to high-quality MP3, M4A formats
- **Smart Format Selection**: Automatic best quality detection

### 🖥️ **Cross-Platform Excellence**

- **Native Performance**: Optimized for macOS, Windows, and Linux
- **Consistent Experience**: Same beautiful interface across all platforms
- **System Integration**: Native file dialogs and notifications

### 🎨 **Beautiful User Experience**

- **Glassmorphism Design**: Modern, translucent UI with depth and elegance
- **Dark/Light Mode**: Automatic theme switching with manual override
- **Responsive Layout**: Adapts perfectly to different window sizes
- **Intuitive Navigation**: Clean, organized interface with helpful tooltips

### ⚡ **Advanced Features**

- **Real-Time Progress**: Live download tracking with speed and ETA
- **Download History**: Complete download logs with automatic cleanup
- **Customizable Settings**: Flexible download paths and preferences
- **Error Recovery**: Intelligent retry mechanisms for failed downloads

<a id="quick-start"></a>

## 🚀 Quick Start

### 📥 Installation

Choose the appropriate installer for your platform from our [GitHub Releases](https://github.com/mralaminahamed/tubegrab/releases) page:

- **macOS**: Download `.dmg` file and drag to Applications
- **Windows**: Download `.msi` installer and run setup
- **Linux**: Download `.AppImage` or `.deb` package

### 🎯 Basic Usage

1. **Launch TubeGrab** from your applications menu
2. **Paste a YouTube URL** into the input field (supports videos and playlists)
3. **Choose your format**:
   - Video: Select quality (4K, 1080p, 720p, etc.)
   - Audio: Choose MP3 or M4A format
4. **Set download location** (optional - uses default Downloads folder)
5. **Click "Start Download"** and watch real-time progress
6. **Access your files** in the designated download folder

### ⚙️ First-Time Setup

- **Configure download path** in Settings (optional)
- **Choose theme preference** (System/Light/Dark)
- **Set audio quality preferences** for music extraction

## 📚 Documentation

### 👤 User Documentation

- **[📖 Complete User Guide](docs/users/guide.md)** - Step-by-step usage instructions
- **[❓ Frequently Asked Questions](docs/users/faq.md)** - Common questions and answers
- **[🔧 Troubleshooting Guide](docs/users/troubleshooting.md)** - Solutions for common issues

### 🛠️ Developer Resources

- **[🚀 Development Setup](docs/getting-started/setup.md)** - Environment configuration
- **[🏗️ System Architecture](docs/getting-started/architecture.md)** - Technical overview
- **[💻 Frontend Development](docs/developers/frontend.md)** - React/TypeScript guide
- **[⚙️ Backend Development](docs/developers/backend.md)** - Rust/Tauri guide
- **[🔌 API Reference](docs/developers/api.md)** - Complete API documentation

## 🛠️ Technology Stack

### 🎨 Frontend

- **React 19.2.3** - Modern React with concurrent features
- **TypeScript 5.9.3** - Type-safe JavaScript development
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **shadcn/ui** - High-quality, accessible component library
- **Lucide React** - Beautiful, consistent icon system

### ⚙️ Backend

- **Tauri 2.0** - Modern desktop application framework
- **Rust** - High-performance, memory-safe systems programming
- **yt-dlp** - Advanced YouTube downloading engine

### 📦 Build & Quality

- **Vite** - Fast, modern build tool
- **ESLint** - JavaScript/TypeScript linting
- **Stylelint** - CSS/SCSS linting
- **Markdownlint** - Markdown formatting
- **Prettier** - Code formatting

### 🖥️ Platform Support

- **macOS** (Intel & Apple Silicon)
- **Windows** (x64)
- **Linux** (x64 & ARM)

## 🤝 Contributing

We ❤️ contributions from the community! Whether you're fixing bugs, adding features, improving documentation, or helping with testing, your help is valuable.

### 🚀 Getting Started

- Read our **[Contributing Guide](docs/CONTRIBUTING.md)** for detailed instructions
- Check out **[Development Setup](docs/getting-started/setup.md)** to get your environment ready
- Browse our **[GitHub Issues](https://github.com/mralaminahamed/tubegrab/issues)** for good first issues

### 📝 Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes with proper commits
4. Run quality checks (`yarn check`)
5. Submit a pull request

### 💬 Community

- **Discussions**: Share ideas and get help
- **Issues**: Report bugs or request features
- **Pull Requests**: Submit code changes

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
Copyright (c) 2025 TubeGrab Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

## 🙏 Acknowledgments

**TubeGrab** was built with ❤️ using amazing open-source technologies:

- **[Tauri](https://tauri.app/)** - The framework that makes it all possible
- **[React](https://react.dev/)** - For building the beautiful user interface
- **[TypeScript](https://typescriptlang.org/)** - For type-safe, maintainable code
- **[Tailwind CSS](https://tailwindcss.com/)** - For the stunning visual design
- **[yt-dlp](https://github.com/yt-dlp/yt-dlp)** - For reliable video downloading
- **[shadcn/ui](https://ui.shadcn.com/)** - For high-quality UI components

---

<div align="center">

**Made with ❤️ by the TubeGrab Team**

[⭐ Star us on GitHub](https://github.com/mralaminahamed/tubegrab) • [🐛 Report Issues](https://github.com/mralaminahamed/tubegrab/issues) • [💬 Join Discussions](https://github.com/mralaminahamed/tubegrab/discussions)

</div>
