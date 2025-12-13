# Getting Started with TubeGrab

Welcome! This guide will help you set up your development environment and get TubeGrab running locally.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

| Tool        | Version | Download Link                                                |
| ----------- | ------- | ------------------------------------------------------------ |
| **Node.js** | 18.0.0+ | [nodejs.org](https://nodejs.org/)                            |
| **Yarn**    | 4.12.0+ | [yarnpkg.com](https://yarnpkg.com/)                          |
| **Rust**    | 1.70.0+ | [rust-lang.org](https://rust-lang.org/)                      |
| **yt-dlp**  | Latest  | [github.com/yt-dlp/yt-dlp](https://github.com/yt-dlp/yt-dlp) |

### Platform-Specific Requirements

#### macOS

```bash
# Install Xcode Command Line Tools
xcode-select --install

# Install yt-dlp
brew install yt-dlp
```

#### Windows

```bash
# Install yt-dlp (using pip)
pip install yt-dlp

# Or download from GitHub releases
# https://github.com/yt-dlp/yt-dlp/releases
```

#### Linux (Ubuntu/Debian)

```bash
# Install system dependencies
sudo apt update
sudo apt install libwebkit2gtk-4.0-dev libwebkit2gtk-4.1-dev \
                 libappindicator3-dev librsvg2-dev patchelf

# Install yt-dlp
sudo apt install yt-dlp
```

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/mralaminahamed/tubegrab.git
cd tubegrab
```

### 2. Install Dependencies

```bash
# Install Node.js dependencies
yarn install

# Rust dependencies are handled automatically by Tauri
```

### 3. Verify Installation

```bash
# Check Node.js and Yarn
node --version    # Should be 18+
yarn --version    # Should be 4.12+

# Check Rust
cargo --version   # Should be 1.70+

# Check yt-dlp
yt-dlp --version  # Should show version number
```

## 🏃‍♂️ Running the Application

### Development Mode

```bash
# Terminal 1: Start the frontend dev server
yarn dev

# Terminal 2: Start Tauri development (opens native app)
yarn tauri:dev
```

### Production Build

```bash
# Build for your current platform
yarn tauri:build

# Build for all platforms (requires additional setup)
yarn tauri:build --bundles all
```

## 🧪 Testing Your Setup

### 1. Basic Functionality Test

1. **Launch the app** using `yarn tauri:dev`
2. **Paste a YouTube URL** (e.g., `https://youtu.be/dQw4w9WgXcQ`)
3. **Verify video detection** - thumbnail and info should appear
4. **Try a download** - select quality and click download

### 2. Code Quality Checks

```bash
# Run all quality checks
yarn check

# Individual checks
yarn typecheck    # TypeScript validation
yarn lint         # Code linting
yarn stylelint    # CSS linting
yarn format:check # Code formatting check
```

## 🏗️ Project Structure

After setup, your project should look like this:

```
tubegrab/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui components
│   │   └── ...             # Feature components
│   ├── lib/                # Utilities
│   ├── services/           # API services
│   ├── types/              # TypeScript types
│   └── utils/              # Helper functions
├── src-tauri/              # Rust backend
│   ├── src/               # Rust source
│   └── Cargo.toml         # Rust dependencies
├── docs/                  # Documentation
├── package.json           # Node.js config
└── tauri.conf.json        # Tauri config
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory (optional):

```bash
# Development settings
VITE_APP_NAME=TubeGrab
VITE_APP_VERSION=1.0.0
```

### Tauri Configuration

The main Tauri configuration is in `src-tauri/tauri.conf.json`:

```json
{
  "productName": "TubeGrab",
  "version": "1.0.0",
  "identifier": "com.tubegrab.app",
  "build": {
    "beforeBuildCommand": "yarn build",
    "beforeDevCommand": "yarn dev"
  }
}
```

## 🐛 Troubleshooting

### Common Issues

#### "Command 'yt-dlp' not found"

```bash
# macOS
brew install yt-dlp

# Ubuntu/Debian
sudo apt install yt-dlp

# Windows (using pip)
pip install yt-dlp
```

#### "Permission denied" errors

```bash
# Fix npm/yarn permissions
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) ~/.yarn
```

#### Rust compilation errors

```bash
# Update Rust
rustup update

# Clean and rebuild
cargo clean
yarn tauri:dev
```

#### Port already in use

```bash
# Kill process using port 1420
lsof -ti:1420 | xargs kill -9

# Or change port in tauri.conf.json
```

### Development Tips

- **Hot Reload**: Frontend changes reload automatically
- **Tauri Dev**: Restart Tauri for backend changes
- **Console Logs**: Check both browser and terminal consoles
- **Clean Install**: `yarn fresh-install` for complete reset

## 📚 Next Steps

Now that you have TubeGrab running:

1. **Explore the Codebase** - Read the [Architecture Guide](./ARCHITECTURE.md)
2. **Understand Components** - Check the [Component Guide](../developers/COMPONENTS.md)
3. **Learn the API** - See the [API Reference](../developers/API.md)
4. **Start Contributing** - Follow the [Contributing Guide](../CONTRIBUTING.md)

## 🎯 Development Workflow

### Daily Development

```bash
# Start development
yarn tauri:dev

# Make changes to React components
# Changes hot-reload automatically

# Make changes to Rust backend
# Restart Tauri dev server

# Run quality checks
yarn check
```

### Building for Production

```bash
# Test production build
yarn tauri:build

# The built app will be in:
# macOS: src-tauri/target/release/bundle/dmg/
# Windows: src-tauri/target/release/bundle/msi/
# Linux: src-tauri/target/release/bundle/deb/
```

## 📞 Getting Help

### Resources

- **Documentation**: [Full Developer Guide](../developers/)
- **Issues**: [GitHub Issues](https://github.com/mralaminahamed/tubegrab/issues)
- **Discussions**: [GitHub Discussions](https://github.com/mralaminahamed/tubegrab/discussions)

### Community Support

- **GitHub Issues**: For bugs and feature requests
- **Discussions**: For questions and general help
- **Pull Requests**: For code contributions

---

**Ready to start developing?** Check out the [Architecture Guide](./ARCHITECTURE.md) next!

_Last updated: December 2025_</content>
<parameter name="filePath">docs/getting-started/SETUP.md
