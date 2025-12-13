# Release Process

This document outlines the complete process for releasing new versions of TubeGrab, from development to distribution.

## 📋 Table of Contents

- [Versioning](#versioning)
- [Release Types](#release-types)
- [Pre-Release Checklist](#pre-release-checklist)
- [Release Process](#release-process)
- [Automated Release](#automated-release)
- [Manual Release](#manual-release)
- [Post-Release](#post-release)
- [Hotfixes](#hotfixes)
- [Rollback](#rollback)

## 🔢 Versioning

TubeGrab follows [Semantic Versioning](https://semver.org/) (MAJOR.MINOR.PATCH):

- **MAJOR** - Breaking changes (2.0.0)
- **MINOR** - New features, backward compatible (1.1.0)
- **PATCH** - Bug fixes, backward compatible (1.0.1)

### Pre-release Versions

- **Alpha** - Early testing (1.0.0-alpha.1)
- **Beta** - Feature complete, testing (1.0.0-beta.1)
- **RC** - Release candidate (1.0.0-rc.1)

## 🏷️ Release Types

### Stable Releases

- Production-ready releases
- Tagged as `v1.0.0`, `v1.1.0`, etc.
- Available for all users
- Include release notes and changelog

### Pre-releases

- Testing releases for early adopters
- Tagged as `v1.0.0-beta.1`, `v1.0.0-rc.1`
- May contain bugs or incomplete features
- Limited distribution

### Development Releases

- Internal releases for testing
- Tagged as `v1.0.0-dev.123abc`
- Not distributed to users
- Used for CI/CD validation

## ✅ Pre-Release Checklist

### Code Quality

- [ ] All tests pass (`yarn check`)
- [ ] Code coverage meets minimum requirements (80%+)
- [ ] No ESLint errors or warnings
- [ ] No TypeScript errors
- [ ] Clippy passes with no warnings
- [ ] Code is properly formatted

### Documentation

- [ ] README updated with new features
- [ ] Changelog updated (see [Keep a Changelog](https://keepachangelog.com/))
- [ ] API documentation updated
- [ ] Migration guides for breaking changes
- [ ] Release notes drafted

### Testing

- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] E2E tests pass
- [ ] Manual testing completed on all platforms
- [ ] Performance benchmarks pass
- [ ] Memory leak testing completed

### Compatibility

- [ ] Tested on Windows 10+
- [ ] Tested on macOS 10.15+
- [ ] Tested on Ubuntu 18.04+
- [ ] yt-dlp compatibility verified
- [ ] Backward compatibility maintained

### Security

- [ ] Security audit completed
- [ ] Dependencies updated and audited
- [ ] No known security vulnerabilities
- [ ] Input validation verified
- [ ] File system operations secured

## 🚀 Release Process

### Phase 1: Preparation (1-2 days)

1. **Create Release Branch**

   ```bash
   git checkout -b release/v1.1.0
   ```

2. **Update Version Numbers**

   ```bash
   # Update package.json
   npm version minor --no-git-tag-version

   # Update tauri.conf.json manually
   # Ensure versions match
   ```

3. **Update Changelog**

   ```markdown
   ## [1.1.0] - 2025-12-15

   ### Added

   - New playlist download feature
   - Enhanced video quality selection

   ### Fixed

   - Download progress reporting
   - Memory usage optimization

   ### Changed

   - Updated yt-dlp integration
   ```

4. **Run Final Tests**
   ```bash
   yarn check
   yarn test:e2e
   ```

### Phase 2: Release Creation (30 minutes)

#### Option A: Automated Release (Recommended)

```bash
# Use the release script
./release.sh

# Follow interactive prompts:
# 1. Select version bump type
# 2. Confirm changelog
# 3. Push changes and create tag
```

#### Option B: Manual Release

```bash
# Update versions
npm version minor --no-git-tag-version

# Edit tauri.conf.json version
# Update Cargo.toml if needed

# Commit changes
git add .
git commit -m "chore: bump version to 1.1.0"

# Create annotated tag
git tag -a v1.1.0 -m "Release v1.1.0

## What's New
- New playlist download feature
- Enhanced video quality selection

## Bug Fixes
- Download progress reporting
- Memory usage optimization"

# Push changes
git push origin main
git push origin v1.1.0
```

### Phase 3: CI/CD Build (10-30 minutes)

GitHub Actions automatically:

1. **Builds** for all platforms (macOS, Windows, Linux)
2. **Tests** the builds
3. **Creates** GitHub release draft
4. **Uploads** platform-specific binaries

### Phase 4: Distribution (15 minutes)

1. **Review** the draft release on GitHub
2. **Edit** release notes if needed
3. **Add** any additional assets
4. **Publish** the release

## 🤖 Automated Release

### Release Script

The `release.sh` script automates the entire process:

```bash
#!/bin/bash

# Interactive release script
echo "TubeGrab Release Script"
echo "======================"

# Check git status
if [[ -n $(git status --porcelain) ]]; then
    echo "❌ Working directory not clean. Please commit or stash changes."
    exit 1
fi

# Select version bump
echo "Select version bump type:"
echo "1) patch (1.0.0 → 1.0.1)"
echo "2) minor (1.0.0 → 1.1.0)"
echo "3) major (1.0.0 → 2.0.0)"
echo "4) custom version"
read -p "Enter choice (1-4): " choice

case $choice in
    1) npm version patch --no-git-tag-version ;;
    2) npm version minor --no-git-tag-version ;;
    3) npm version major --no-git-tag-version ;;
    4) read -p "Enter custom version: " version
       npm version $version --no-git-tag-version ;;
    *) echo "Invalid choice"; exit 1 ;;
esac

# Update tauri.conf.json
version=$(node -p "require('./package.json').version")
sed -i '' "s/\"version\": \"[^\"]*\"/\"version\": \"$version\"/" src-tauri/tauri.conf.json

# Commit and tag
git add .
git commit -m "chore: bump version to $version"
git tag -a "v$version" -m "Release v$version"

# Push
git push origin main
git push origin "v$version"

echo "✅ Release v$version created and pushed!"
echo "GitHub Actions will now build and create the release."
```

### GitHub Actions Workflow

```yaml
# .github/workflows/release.yml
name: Release

on:
  push:
    tags:
      - 'v*'

jobs:
  release:
    runs-on: ${{ matrix.os }}

    strategy:
      matrix:
        include:
          - os: macos-latest
            target: x86_64-apple-darwin
          - os: macos-latest
            target: aarch64-apple-darwin
          - os: windows-latest
            target: x86_64-pc-windows-msvc
          - os: ubuntu-latest
            target: x86_64-unknown-linux-gnu

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'

      - name: Setup Rust
        uses: dtolnay/rust-toolchain@stable
        with:
          targets: ${{ matrix.target }}

      - name: Install dependencies
        run: yarn install

      - name: Build application
        run: yarn tauri:build

      - name: Upload artifacts
        uses: actions/upload-artifact@v4
        with:
          name: tubegrab-${{ matrix.target }}
          path: src-tauri/target/release/bundle/
```

## 🔧 Manual Release

If automated release fails:

### 1. Local Build

```bash
# Build for current platform
yarn tauri:build

# Build for all platforms (requires cross-compilation setup)
yarn tauri:build --bundles all
```

### 2. Create GitHub Release

1. Go to [Releases](https://github.com/mralaminahamed/tubegrab/releases)
2. Click "Create a new release"
3. **Tag version**: `v1.1.0`
4. **Release title**: `TubeGrab v1.1.0`
5. **Description**: Copy from changelog
6. **Upload binaries** from `src-tauri/target/release/bundle/`
7. **Publish release**

### 3. Update Homebrew (macOS)

```bash
# Update Homebrew formula (if applicable)
# This requires maintaining a Homebrew tap
```

## 🎯 Post-Release

### Immediate Actions

1. **Monitor** GitHub Actions for build failures
2. **Check** release downloads and user feedback
3. **Update** website/download page if applicable
4. **Announce** release on social media/forums

### Follow-up Tasks

1. **Update** issue labels and milestones
2. **Close** completed issues and PRs
3. **Create** new milestone for next version
4. **Plan** next release cycle

### Communication

- **Discord/Slack**: Announce release to community
- **Twitter/LinkedIn**: Share release highlights
- **Blog**: Write detailed release post
- **Newsletter**: Send to subscribers

## 🔥 Hotfixes

### When to Create Hotfixes

- Critical security vulnerabilities
- Major functionality broken
- Data loss or corruption issues
- Platform-specific crashes

### Hotfix Process

1. **Create hotfix branch** from last stable release

   ```bash
   git checkout -b hotfix/critical-bug v1.0.0
   ```

2. **Apply minimal fix** - only the critical issue

3. **Test thoroughly** - ensure no regressions

4. **Release as patch version**

   ```bash
   # Version: 1.0.1 (patch release)
   npm version patch --no-git-tag-version
   ```

5. **Tag and release**
   ```bash
   git tag -a v1.0.1 -m "Hotfix: Critical bug fix"
   git push origin hotfix/critical-bug
   git push origin v1.0.1
   ```

## ↩️ Rollback

### When to Rollback

- Critical bugs in production
- Security vulnerabilities discovered
- Major compatibility issues
- User-reported data loss

### Rollback Process

1. **Identify** the problematic release
2. **Create** rollback branch from previous stable version
3. **Test** the rollback thoroughly
4. **Release** as patch version with rollback notice
5. **Communicate** clearly to users about the rollback

### Rollback Communication

```markdown
## ⚠️ URGENT: TubeGrab v1.1.0 Rollback

Due to a critical issue discovered in v1.1.0, we have rolled back to v1.0.2.

### What Happened

- Issue discovered in v1.1.0 affecting [describe issue]
- Immediate rollback to ensure stability

### What to Do

1. Download v1.0.2 from the releases page
2. Uninstall v1.1.0
3. Install v1.0.2

### Timeline

- v1.1.1 (with fix): Expected in 24 hours
- Full investigation: Complete within 48 hours

We apologize for any inconvenience caused.
```

## 📊 Release Metrics

### Track These Metrics

- **Download counts** by platform and version
- **Installation success rate**
- **Crash reports** and error rates
- **User feedback** and ratings
- **Support ticket volume**
- **Time to release** (from feature complete to published)

### Release Dashboard

Consider using tools like:

- **GitHub Insights** for repository analytics
- **Sentry** for error tracking
- **Google Analytics** for website metrics
- **Custom dashboards** for release metrics

## 📋 Release Templates

### Release Notes Template

```markdown
## 🎉 TubeGrab v1.1.0

### ✨ New Features

- Feature description with screenshots/links
- Another new feature

### 🐛 Bug Fixes

- Fixed issue with download progress
- Resolved memory leak in playlist downloads

### 🔧 Improvements

- Enhanced UI performance
- Better error messages

### 📦 Installation

Download from [GitHub Releases](https://github.com/mralaminahamed/tubegrab/releases/tag/v1.1.0)

### 🙏 Acknowledgments

Thanks to our contributors: @user1, @user2

### 📝 Full Changelog

See the [changelog](CHANGELOG.md) for complete details.
```

### Changelog Format

```markdown
# Changelog

All notable changes to TubeGrab will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- New playlist download feature
- Enhanced video quality selection

### Fixed

- Download progress reporting issue
- Memory usage optimization

### Changed

- Updated yt-dlp integration
- Improved error handling

## [1.0.0] - 2025-12-01

### Added

- Initial release
- Basic YouTube video downloading
- Cross-platform support (Windows, macOS, Linux)
```

---

**For contribution guidelines, see [CONTRIBUTING.md](../CONTRIBUTING.md).**

_Last updated: December 2025_</content>
<parameter name="filePath">docs/RELEASE_PROCESS.md
