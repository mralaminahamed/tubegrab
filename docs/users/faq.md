# TubeGrab FAQ

Frequently asked questions about TubeGrab. Can't find what you're looking for? Check our [User Guide](guide.md) or [Troubleshooting](troubleshooting.md) guides.

## 📋 Table of Contents

- [General Questions](#general-questions)
- [Download Questions](#download-questions)
- [Technical Questions](#technical-questions)
- [Platform Questions](#platform-questions)
- [Legal & Ethical Questions](#legal--ethical-questions)

## ❓ General Questions

### What is TubeGrab?

TubeGrab is a modern, cross-platform desktop application for downloading YouTube videos. It provides a beautiful interface for downloading videos in various qualities and formats, with support for playlists and batch downloads.

### Is TubeGrab free?

Yes, TubeGrab is completely free and open source. You can download it from our [GitHub releases page](https://github.com/mralaminahamed/tubegrab/releases).

### What platforms does TubeGrab support?

TubeGrab supports:

- **macOS** (Intel and Apple Silicon)
- **Windows** (64-bit)
- **Linux** (Ubuntu, Fedora, and other distributions)

### Do I need to install anything else?

TubeGrab is a standalone application, but it requires `yt-dlp` (a YouTube downloader) to be installed on your system. The application will guide you through this during setup.

## 📥 Download Questions

### What video formats does TubeGrab support?

TubeGrab supports all formats available on YouTube, including:

- **MP4** - Most compatible video format
- **WebM** - Modern web video format
- **M4A** - Audio-only format
- **MP3** - Legacy audio format (when available)

### What quality options are available?

Available qualities depend on the video, but typically include:

- **4K** (2160p) - Ultra high definition
- **1080p** - Full HD
- **720p** - HD
- **480p** - Standard definition
- **360p** - Low quality

### Can I download entire playlists?

Yes! TubeGrab supports:

- **Full playlist downloads** - Download all videos at once
- **Selective downloads** - Choose specific videos from a playlist
- **Batch processing** - Handle multiple videos efficiently

### How fast are the downloads?

Download speeds depend on:

- Your internet connection speed
- YouTube's servers
- Video quality selected
- Network congestion

Typical speeds range from 1-10 MB/s depending on these factors.

### Can I pause and resume downloads?

Currently, TubeGrab doesn't support pausing downloads mid-stream. If a download is interrupted, you'll need to restart it. This is a planned feature for future versions.

## 🛠️ Technical Questions

### How does TubeGrab work?

TubeGrab uses `yt-dlp`, a powerful command-line tool that:

1. Extracts video information from YouTube
2. Downloads video/audio streams
3. Combines them into the requested format
4. Saves the file to your specified location

### Is my data secure?

Yes, TubeGrab:

- Doesn't collect or transmit personal data
- Only accesses YouTube's public APIs
- Stores settings locally on your device
- Doesn't require account creation or login

### Can I change the download location?

Yes! You can set a custom download folder in Settings:

1. Open TubeGrab
2. Click the Settings button in the toolbar
3. Click "Browse" next to "Download Location"
4. Select your preferred folder

### What are the system requirements?

**Minimum Requirements:**

- OS: Windows 10+, macOS 10.15+, Ubuntu 18.04+
- RAM: 4GB
- Storage: 500MB free space
- Internet: Stable connection

**Recommended:**

- OS: Latest versions
- RAM: 8GB+
- Storage: SSD with 1GB+ free space
- Internet: Broadband connection

## 🖥️ Platform Questions

### Why isn't TubeGrab available on mobile?

TubeGrab is designed as a desktop application because:

- Mobile platforms have restrictions on background downloads
- Desktop provides better performance for video processing
- Desktop allows for larger file handling
- Desktop provides better user interface for complex operations

### Can I use TubeGrab on multiple computers?

Yes! TubeGrab can be installed on multiple computers. Each installation is independent, so you'll need to configure settings on each device.

### Does TubeGrab work with VPNs?

Yes, TubeGrab works with VPNs. However:

- Some VPNs may slow down download speeds
- Certain geographic restrictions may still apply
- Try different VPN servers if you encounter issues

### Can I run TubeGrab in a virtual machine?

Yes, TubeGrab works in virtual machines as long as:

- The VM has internet access
- The guest OS is supported
- Sufficient resources are allocated
- `yt-dlp` can be installed in the VM

## ⚖️ Legal & Ethical Questions

### Is downloading YouTube videos legal?

**Short Answer:** It depends on your location, the content, and how you use it.

**Important Considerations:**

- **Personal Use:** Generally acceptable for personal, non-commercial use
- **Copyright:** Respect copyright holders' rights
- **Fair Use:** May apply in some jurisdictions for educational purposes
- **Terms of Service:** YouTube's ToS prohibit downloading, but this is rarely enforced for personal use

**Always:**

- Download content you have legal rights to
- Respect content creators' wishes
- Don't redistribute downloaded content commercially
- Check local laws regarding digital content

### Can I download copyrighted content?

**Generally, no.** Downloading copyrighted content without permission may violate:

- Copyright laws
- YouTube's Terms of Service
- Content creator's rights

**Exceptions:**

- Content you've created yourself
- Content with Creative Commons licensing
- Public domain content
- Content covered under fair use (varies by country)

### What about YouTube Premium content?

YouTube Premium content (paid videos) cannot be downloaded using TubeGrab or similar tools. This is intentionally restricted by YouTube.

### Can I share downloaded videos?

**Legally:** Only if you have permission from the copyright holder or the content is in the public domain.

**Ethically:** Consider the impact on content creators. Many creators rely on ad revenue and views for income.

## 🔧 Advanced Questions

### Can I customize the file naming?

Currently, TubeGrab uses YouTube's default naming. Custom naming patterns are planned for future versions.

### Does TubeGrab support subtitles?

Not currently, but subtitle download is planned for future releases.

### Can I convert videos to different formats?

TubeGrab automatically handles format conversion for compatibility. Additional format options are planned for future versions.

### What's the maximum video length?

TubeGrab can download videos of any length, but very long videos may take significant time and disk space.

### Can I download private videos?

No, TubeGrab can only download publicly available videos. Private videos require authentication that TubeGrab doesn't support.

## 🚀 Future Features

### Planned Features

- **Pause/Resume downloads**
- **Custom file naming**
- **Subtitle download**
- **Video trimming**
- **Batch format conversion**
- **Download queue management**
- **Proxy support**
- **Bandwidth limiting**

### Feature Requests

Have a feature idea? [Create a GitHub Issue](https://github.com/mralaminahamed/tubegrab/issues/new?labels=enhancement) with:

- Clear description of the feature
- Use case and benefits
- Any technical considerations

## 🆘 Still Need Help?

### Additional Resources

- **[User Guide](guide.md)** - Complete usage instructions
- **[Troubleshooting](troubleshooting.md)** - Common issues and solutions
- **[GitHub Issues](https://github.com/mralaminahamed/tubegrab/issues)** - Bug reports and feature requests
- **[GitHub Discussions](https://github.com/mralaminahamed/tubegrab/discussions)** - Community support

### Getting Support

1. **Check existing documentation** first
2. **Search GitHub Issues** for similar problems
3. **Create detailed bug reports** with all relevant information
4. **Ask the community** in GitHub Discussions

### Contributing

Want to help improve TubeGrab? See our [Contributing Guide](../CONTRIBUTING.md) to get started!

---

**Have a question not answered here?** [Ask in GitHub Discussions](https://github.com/mralaminahamed/tubegrab/discussions) or [create an issue](https://github.com/mralaminahamed/tubegrab/issues/new).

_Last updated: December 2025_</content>
<parameter name="filePath">docs/users/FAQ.md
