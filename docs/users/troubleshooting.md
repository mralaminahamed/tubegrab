# TubeGrab Troubleshooting Guide

This guide helps you resolve common issues and problems you might encounter while using TubeGrab.

## 📋 Table of Contents

- [Download Issues](#download-issues)
- [Application Errors](#application-errors)
- [Network Problems](#network-problems)
- [File System Issues](#file-system-issues)
- [Performance Problems](#performance-problems)
- [Platform-Specific Issues](#platform-specific-issues)
- [Getting Help](#getting-help)

## 📥 Download Issues

### "Download failed" Error

**Symptoms:**

- Download starts but fails immediately
- Progress bar shows error status
- Error message appears in the interface

**Solutions:**

1. **Check URL validity**
   - Ensure the YouTube URL is correct and accessible
   - Try opening the URL in your browser first
   - Check if the video is publicly available

2. **Verify format availability**
   - Some videos may not have certain quality options
   - Try selecting a different quality or format
   - Check if the video allows downloads

3. **Check download path**
   - Ensure the download folder exists and is writable
   - Verify you have sufficient disk space
   - Try changing the download location in Settings

### Slow Download Speeds

**Symptoms:**

- Downloads are slower than expected
- Progress bar moves very slowly

**Solutions:**

1. **Check internet connection**
   - Test your download speed with a speed test
   - Try restarting your router/modem
   - Consider using a wired connection instead of WiFi

2. **Limit concurrent downloads**
   - Avoid downloading multiple videos simultaneously
   - Close other bandwidth-intensive applications

3. **Choose appropriate quality**
   - Lower quality videos download faster
   - Consider downloading audio-only for faster results

### Download Stuck at 0%

**Symptoms:**

- Download starts but progress remains at 0%
- No progress after several minutes

**Solutions:**

1. **Cancel and retry**
   - Cancel the current download
   - Wait a few seconds and try again

2. **Check network connectivity**
   - Ensure stable internet connection
   - Try disabling VPN or proxy if used

3. **Restart application**
   - Close and reopen TubeGrab
   - Try a different video to test

## 🚨 Application Errors

### Application Won't Start

**Symptoms:**

- TubeGrab fails to launch
- Error messages on startup

**Solutions:**

1. **Check system requirements**
   - Ensure you have the minimum required OS version
   - Verify sufficient RAM and disk space

2. **Reinstall application**
   - Download the latest version from releases
   - Completely uninstall the old version first
   - Install in a different location if possible

3. **Check antivirus software**
   - Temporarily disable antivirus during installation
   - Add TubeGrab to antivirus exclusions
   - Check if antivirus is blocking the application

### Settings Not Saving

**Symptoms:**

- Settings changes don't persist after restart
- Download path reverts to default

**Solutions:**

1. **Check file permissions**
   - Ensure TubeGrab can write to its settings directory
   - Try running as administrator (Windows) or with sudo (Linux/macOS)

2. **Reset settings**
   - Delete the settings file manually
   - The application will create new default settings

3. **Check disk space**
   - Ensure sufficient space in the settings directory
   - Clear temporary files if needed

### UI Not Responding

**Symptoms:**

- Interface becomes unresponsive
- Buttons don't work
- Window won't close properly

**Solutions:**

1. **Force quit and restart**
   - Use your OS task manager to force quit TubeGrab
   - Restart the application

2. **Check system resources**
   - Monitor CPU and memory usage
   - Close other resource-intensive applications

3. **Update application**
   - Check for and install the latest version
   - Updates often include stability fixes

## 🌐 Network Problems

### Connection Timeouts

**Symptoms:**

- Downloads fail with timeout errors
- "Network error" messages

**Solutions:**

1. **Check firewall settings**
   - Ensure TubeGrab can access the internet
   - Add TubeGrab to firewall exceptions
   - Temporarily disable firewall for testing

2. **Try different network**
   - Switch between WiFi and wired connections
   - Try using mobile data if available
   - Test with a different device on the same network

3. **VPN and proxy issues**
   - Disable VPN temporarily
   - Check proxy settings
   - Try connecting without proxy

### Geographic Restrictions

**Symptoms:**

- "Video unavailable in your country" errors
- Downloads fail for certain videos

**Solutions:**

1. **Use VPN**
   - Connect to a VPN server in an allowed country
   - Ensure VPN is compatible with YouTube

2. **Check video availability**
   - Some content has geographic restrictions
   - Try different videos to test

3. **Contact content owner**
   - Some restrictions are set by content creators
   - Check video description for availability info

## 💾 File System Issues

### Permission Denied

**Symptoms:**

- "Permission denied" error messages
- Downloads fail to save

**Solutions:**

1. **Check folder permissions**
   - Ensure write access to download folder
   - Try a different download location
   - Run TubeGrab with elevated permissions

2. **Antivirus interference**
   - Temporarily disable antivirus
   - Add download folder to antivirus exclusions
   - Check antivirus logs for blocked actions

3. **Disk space issues**
   - Verify sufficient free space
   - Clear temporary files and cache
   - Check for disk errors

### File Already Exists

**Symptoms:**

- "File already exists" error
- Download fails due to naming conflicts

**Solutions:**

1. **Choose different location**
   - Select a different download folder
   - Create a new subfolder for downloads

2. **Clear existing files**
   - Delete or move existing files
   - Use a different filename if possible

3. **Check file locking**
   - Ensure files aren't open in other applications
   - Close any programs using the files

## ⚡ Performance Problems

### High CPU Usage

**Symptoms:**

- Application uses excessive CPU resources
- System becomes slow during downloads

**Solutions:**

1. **Limit concurrent operations**
   - Avoid multiple simultaneous downloads
   - Close unnecessary applications

2. **Update application**
   - Install the latest version with performance improvements
   - Check release notes for performance fixes

3. **System optimization**
   - Ensure system is up to date
   - Check for malware or system issues

### High Memory Usage

**Symptoms:**

- Application uses excessive RAM
- System becomes unresponsive

**Solutions:**

1. **Restart application**
   - Close and reopen TubeGrab
   - This clears memory leaks

2. **Check system resources**
   - Ensure sufficient RAM is available
   - Close other memory-intensive applications

3. **Update system**
   - Install latest OS updates
   - Update system drivers

## 🖥️ Platform-Specific Issues

### Windows Issues

**Common Problems:**

- Installation fails with permission errors
- Application won't start after installation

**Solutions:**

```bash
# Run installer as administrator
# Right-click installer → "Run as administrator"

# Check Windows Defender exclusions
# Settings → Update & Security → Windows Security → Virus & threat protection → Manage settings → Exclusions

# Reset Windows Store cache
wsreset.exe
```

### macOS Issues

**Common Problems:**

- "App is damaged" error on first run
- Permission issues with downloads

**Solutions:**

```bash
# Bypass Gatekeeper for first run
xattr -rd com.apple.quarantine /Applications/TubeGrab.app

# Check System Integrity Protection
csrutil status

# Reset download folder permissions
chmod 755 ~/Downloads
```

### Linux Issues

**Common Problems:**

- Missing system dependencies
- Permission issues with AppImage

**Solutions:**

```bash
# Install missing dependencies (Ubuntu/Debian)
sudo apt update
sudo apt install libwebkit2gtk-4.0-dev libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf

# Make AppImage executable
chmod +x TubeGrab.AppImage

# Run with elevated permissions if needed
sudo ./TubeGrab.AppImage
```

## 🆘 Getting Help

### Before Asking for Help

**Gather Information:**

- TubeGrab version and platform
- Exact error messages
- Steps to reproduce the issue
- System specifications
- Network conditions

**Try Basic Troubleshooting:**

- Restart TubeGrab
- Restart your computer
- Check internet connection
- Try a different video
- Update to the latest version

### Support Channels

1. **GitHub Issues**
   - Search existing issues first
   - Create detailed bug reports
   - Include all relevant information

2. **GitHub Discussions**
   - Ask questions in Q&A section
   - Share solutions with community
   - Get help from other users

3. **Documentation**
   - Check this troubleshooting guide
   - Read the User Guide for usage help
   - Review FAQ for common questions

### Creating Effective Bug Reports

**Include:**

- **Clear title** describing the problem
- **Step-by-step reproduction** instructions
- **Expected vs actual behavior**
- **Screenshots** of error messages
- **System information** (OS, version, hardware)
- **Log files** if available

**Example:**

```
Title: Download fails with "Network timeout" on Windows 11

Description:
When trying to download any YouTube video, the download fails after 30 seconds with "Network timeout" error.

Steps to reproduce:
1. Open TubeGrab v1.0.0 on Windows 11
2. Paste URL: https://youtu.be/dQw4w9WgXcQ
3. Click "Get Video Info"
4. Select any quality
5. Click "Start Download"
6. Wait 30 seconds - download fails

Expected: Video downloads successfully
Actual: Error message "Network timeout"

System info:
- Windows 11 Pro 22H2
- TubeGrab 1.0.0
- Internet connection: 100 Mbps fiber
```

### Community Support

- **Be patient** - responses may take time
- **Be specific** - provide all relevant details
- **Search first** - your issue may already be solved
- **Help others** - share solutions you find

---

**Still having issues?** [Create a GitHub Issue](https://github.com/mralaminahamed/tubegrab/issues/new) with detailed information.

_Last updated: December 2025_
