# Backend Development Guide

This guide covers Rust/Tauri development practices and patterns used in TubeGrab's backend.

## 📋 Table of Contents

- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Tauri Commands](#tauri-commands)
- [Error Handling](#error-handling)
- [File System Operations](#file-system-operations)
- [Async Programming](#async-programming)
- [Security Considerations](#security-considerations)
- [Performance Optimization](#performance-optimization)
- [Testing](#testing)
- [Code Quality](#code-quality)

## 🛠️ Technology Stack

### Core Technologies

- **Rust 1.70+** - Systems programming language
- **Tauri 2.0** - Modern desktop app framework
- **Tokio** - Async runtime for Rust
- **Serde** - Serialization framework

### External Dependencies

- **yt-dlp** - YouTube downloading utility
- **reqwest** - HTTP client
- **tokio-process** - Process management
- **dirs** - Cross-platform directory handling

### Development Tools

- **Cargo** - Rust package manager and build tool
- **rustc** - Rust compiler
- **clippy** - Rust linter
- **rustfmt** - Code formatter

## 📁 Project Structure

```
src-tauri/
├── src/
│   ├── main.rs              # Application entry point
│   ├── lib.rs               # Library exports and Tauri setup
│   └── commands.rs          # Tauri command handlers
├── Cargo.toml               # Rust dependencies and configuration
├── tauri.conf.json          # Tauri configuration
└── build.rs                 # Build script (if needed)
```

## ⚡ Tauri Commands

### Command Structure

**Define commands in `commands.rs`:**

```rust
use tauri::command;

// Command function signature
#[tauri::command]
pub async fn download_video(options: DownloadOptions) -> Result<(), String> {
    // Implementation
    Ok(())
}
```

**Register commands in `lib.rs`:**

```rust
// lib.rs
mod commands;

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            commands::download_video,
            commands::get_video_info,
            commands::get_app_settings,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

### Command Patterns

#### Input Validation

```rust
#[tauri::command]
pub async fn download_video(options: DownloadOptions) -> Result<(), String> {
    // Validate input
    if options.url.is_empty() {
        return Err("URL cannot be empty".to_string());
    }

    if !options.url.starts_with("http") {
        return Err("Invalid URL format".to_string());
    }

    // Continue with business logic
    Ok(())
}
```

#### Error Propagation

```rust
#[tauri::command]
pub async fn get_video_info(url: &str) -> Result<VideoInfo, String> {
    match fetch_video_data(url).await {
        Ok(data) => {
            let video_info = parse_video_info(data)?;
            Ok(video_info)
        }
        Err(e) => Err(format!("Failed to fetch video info: {}", e)),
    }
}
```

#### Async Operations

```rust
#[tauri::command]
pub async fn download_video(options: DownloadOptions) -> Result<(), String> {
    // Spawn blocking operation on a separate thread
    tokio::task::spawn_blocking(move || {
        // CPU-intensive operations here
        perform_download(options)
    })
    .await
    .map_err(|e| format!("Download task failed: {}", e))?
}
```

## 🚨 Error Handling

### Result Types

**Use Result for all operations that can fail:**

```rust
// Function signature with Result
fn parse_video_url(url: &str) -> Result<VideoId, ParseError> {
    // Implementation
}

// Usage
match parse_video_url(input_url) {
    Ok(video_id) => {
        // Handle success
        process_video(video_id).await?;
    }
    Err(e) => {
        // Handle error
        return Err(format!("Invalid video URL: {}", e));
    }
}
```

### Custom Error Types

```rust
#[derive(Debug)]
pub enum DownloadError {
    Network(reqwest::Error),
    FileSystem(std::io::Error),
    Validation(String),
    YoutubeApi(String),
}

impl std::fmt::Display for DownloadError {
    fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
        match self {
            DownloadError::Network(e) => write!(f, "Network error: {}", e),
            DownloadError::FileSystem(e) => write!(f, "File system error: {}", e),
            DownloadError::Validation(msg) => write!(f, "Validation error: {}", msg),
            DownloadError::YoutubeApi(msg) => write!(f, "YouTube API error: {}", msg),
        }
    }
}

impl std::error::Error for DownloadError {}
```

### Error Conversion

```rust
// Convert external errors to our custom type
impl From<reqwest::Error> for DownloadError {
    fn from(error: reqwest::Error) -> Self {
        DownloadError::Network(error)
    }
}

impl From<std::io::Error> for DownloadError {
    fn from(error: std::io::Error) -> Self {
        DownloadError::FileSystem(error)
    }
}
```

## 💾 File System Operations

### Safe Path Handling

```rust
use std::path::PathBuf;

fn get_settings_path() -> Result<PathBuf, String> {
    let mut path = dirs::data_dir()
        .ok_or("Could not find data directory")?;

    // Create application directory
    path.push("tubegrab");
    std::fs::create_dir_all(&path)
        .map_err(|e| format!("Failed to create app directory: {}", e))?;

    // Settings file
    path.push("settings.json");
    Ok(path)
}
```

### File Operations with Error Handling

```rust
use tokio::fs;
use serde_json;

pub async fn save_settings(settings: &AppSettings) -> Result<(), String> {
    let path = get_settings_path()?;

    // Serialize to JSON
    let json = serde_json::to_string_pretty(settings)
        .map_err(|e| format!("Failed to serialize settings: {}", e))?;

    // Write to file atomically
    let temp_path = path.with_extension("tmp");
    fs::write(&temp_path, &json)
        .await
        .map_err(|e| format!("Failed to write settings: {}", e))?;

    // Atomic rename
    fs::rename(&temp_path, &path)
        .await
        .map_err(|e| format!("Failed to save settings: {}", e))?;

    Ok(())
}
```

### Directory Operations

```rust
pub async fn ensure_download_directory(path: &str) -> Result<(), String> {
    let path_buf = PathBuf::from(path);

    // Check if path exists
    if !path_buf.exists() {
        return Err(format!("Directory does not exist: {}", path));
    }

    // Check if it's actually a directory
    if !path_buf.is_dir() {
        return Err(format!("Path is not a directory: {}", path));
    }

    // Check write permissions
    let test_file = path_buf.join(".write_test");
    match fs::write(&test_file, b"test").await {
        Ok(_) => {
            let _ = fs::remove_file(&test_file).await; // Clean up
            Ok(())
        }
        Err(e) => Err(format!("No write permission: {}", e)),
    }
}
```

## 🔄 Async Programming

### Tokio Runtime

**Tauri uses Tokio for async operations:**

```rust
#[tauri::command]
pub async fn download_video(options: DownloadOptions) -> Result<(), String> {
    // Async operations are automatically handled by Tauri
    let result = perform_async_operation(options).await?;
    Ok(result)
}
```

### Blocking Operations

**Handle CPU-intensive tasks properly:**

```rust
use tokio::task;

#[tauri::command]
pub async fn process_video_file(input_path: &str, output_path: &str) -> Result<(), String> {
    // Spawn blocking operation on a separate thread
    task::spawn_blocking(move || {
        // CPU-intensive video processing here
        // This won't block the async runtime
        video_processor::convert_format(input_path, output_path)
    })
    .await
    .map_err(|e| format!("Processing failed: {}", e))?
}
```

### Concurrent Operations

```rust
use futures::future::join_all;

#[tauri::command]
pub async fn download_playlist_videos(
    video_urls: Vec<String>,
    output_path: &str
) -> Result<(), String> {
    // Create concurrent download tasks
    let download_tasks = video_urls.into_iter().map(|url| {
        let output_path = output_path.to_string();
        tokio::spawn(async move {
            download_single_video(&url, &output_path).await
        })
    });

    // Wait for all downloads to complete
    let results = join_all(download_tasks).await;

    // Check for any failures
    for result in results {
        result.map_err(|e| format!("Download task failed: {}", e))??;
    }

    Ok(())
}
```

## 🔒 Security Considerations

### Input Validation

**Validate all inputs from the frontend:**

```rust
fn validate_download_options(options: &DownloadOptions) -> Result<(), String> {
    // URL validation
    if options.url.len() > 2048 {
        return Err("URL too long".to_string());
    }

    if !options.url.starts_with("https://") {
        return Err("Only HTTPS URLs allowed".to_string());
    }

    // Path validation
    if options.output_path.contains("..") {
        return Err("Path traversal not allowed".to_string());
    }

    // Check for dangerous characters
    let dangerous_chars = ['<', '>', '|', '&', ';'];
    if options.output_path.chars().any(|c| dangerous_chars.contains(&c)) {
        return Err("Invalid characters in path".to_string());
    }

    Ok(())
}
```

### Command Injection Prevention

**Use proper argument passing:**

```rust
use tokio::process::Command;

// ✅ Safe - use proper argument arrays
let output = Command::new("yt-dlp")
    .args(&["--output", &safe_path, &url])
    .output()
    .await?;

// ❌ Unsafe - string concatenation
// let command = format!("yt-dlp --output {} {}", path, url);
// execute_command(&command);
```

### File System Security

**Restrict file operations:**

```rust
fn is_path_safe(base_dir: &Path, requested_path: &Path) -> bool {
    // Ensure the path doesn't escape the base directory
    requested_path.starts_with(base_dir) &&
    !requested_path.components().any(|c| matches!(c, std::path::Component::ParentDir))
}

#[tauri::command]
pub async fn read_file(safe_base_path: &str, filename: &str) -> Result<String, String> {
    let base_path = PathBuf::from(safe_base_path);
    let requested_path = base_path.join(filename);

    if !is_path_safe(&base_path, &requested_path) {
        return Err("Access denied: path traversal attempt".to_string());
    }

    // Safe to read the file
    fs::read_to_string(&requested_path)
        .await
        .map_err(|e| format!("Failed to read file: {}", e))
}
```

## ⚡ Performance Optimization

### Memory Management

**Use efficient data structures:**

```rust
// Use Vec for dynamic arrays
let mut downloads: Vec<DownloadTask> = Vec::new();

// Pre-allocate capacity if known
let mut results = Vec::with_capacity(video_count);

// Use String for owned strings, &str for borrowing
fn process_title(title: &str) -> String {
    // Process without unnecessary allocations
    title.trim().to_string()
}
```

### Resource Pooling

**Reuse expensive resources:**

```rust
use std::sync::Arc;
use tokio::sync::Mutex;

struct HttpClientPool {
    client: Arc<reqwest::Client>,
}

impl HttpClientPool {
    fn new() -> Self {
        Self {
            client: Arc::new(reqwest::Client::new()),
        }
    }

    async fn make_request(&self, url: &str) -> Result<String, reqwest::Error> {
        self.client.get(url).send().await?.text().await
    }
}
```

### Caching

**Cache expensive operations:**

```rust
use std::collections::HashMap;
use tokio::sync::Mutex;

struct VideoCache {
    cache: Mutex<HashMap<String, VideoInfo>>,
    ttl: std::time::Duration,
}

impl VideoCache {
    async fn get_or_fetch(&self, video_id: &str) -> Result<VideoInfo, String> {
        let mut cache = self.cache.lock().await;

        if let Some(cached) = cache.get(video_id) {
            return Ok(cached.clone());
        }

        // Fetch from API
        let video_info = fetch_video_info(video_id).await?;
        cache.insert(video_id.to_string(), video_info.clone());

        Ok(video_info)
    }
}
```

## 🧪 Testing

### Unit Tests

**Test individual functions:**

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_validate_download_options() {
        // Valid options
        let valid_options = DownloadOptions {
            url: "https://youtu.be/dQw4w9WgXcQ".to_string(),
            format_id: "best".to_string(),
            output_path: "/tmp/downloads".to_string(),
        };
        assert!(validate_download_options(&valid_options).is_ok());

        // Invalid URL
        let invalid_options = DownloadOptions {
            url: "not-a-url".to_string(),
            format_id: "best".to_string(),
            output_path: "/tmp/downloads".to_string(),
        };
        assert!(validate_download_options(&invalid_options).is_err());
    }

    #[test]
    fn test_format_duration() {
        assert_eq!(format_duration(65), "1:05");
        assert_eq!(format_duration(3661), "1:01:01");
        assert_eq!(format_duration(0), "0:00");
    }
}
```

### Integration Tests

**Test command interactions:**

```rust
#[cfg(test)]
mod integration_tests {
    use super::*;
    use tauri::test::{mock_context, MockRuntime};

    #[tokio::test]
    async fn test_download_video_command() {
        let context = mock_context::<MockRuntime>();

        // Test the command handler
        let result = download_video(DownloadOptions {
            url: "https://youtu.be/test".to_string(),
            format_id: "best".to_string(),
            output_path: "/tmp/test".to_string(),
        }).await;

        // Assert expected behavior
        assert!(result.is_ok());
    }
}
```

### Async Testing

**Test async operations:**

```rust
#[tokio::test]
async fn test_concurrent_downloads() {
    let video_urls = vec![
        "https://youtu.be/video1".to_string(),
        "https://youtu.be/video2".to_string(),
        "https://youtu.be/video3".to_string(),
    ];

    let results = download_playlist_videos(video_urls, "/tmp/downloads").await;

    // All downloads should succeed
    assert!(results.is_ok());
}
```

## 📏 Code Quality

### Rust Best Practices

**Follow Rust idioms:**

```rust
// ✅ Use iterators and functional programming
let valid_urls: Vec<&str> = urls.iter()
    .filter(|url| url.starts_with("https://"))
    .map(|url| url.as_str())
    .collect();

// ✅ Use pattern matching
match result {
    Ok(value) => process_value(value),
    Err(DownloadError::Network(e)) => handle_network_error(e),
    Err(DownloadError::FileSystem(e)) => handle_fs_error(e),
    Err(e) => handle_generic_error(e),
}

// ✅ Use meaningful variable names
fn download_video_to_path(video_id: &str, destination: &Path) -> Result<(), DownloadError> {
    // Implementation
}
```

### Documentation

**Document public APIs:**

````rust
/// Downloads a video from YouTube using the specified options.
///
/// This function handles the complete download process including:
/// - URL validation
/// - Format selection
/// - File system operations
/// - Progress reporting
///
/// # Arguments
///
/// * `options` - Download configuration including URL, format, and output path
///
/// # Returns
///
/// Returns `Ok(())` on successful download, or an error message on failure.
///
/// # Errors
///
/// This function can return the following errors:
/// * `"Invalid URL"` - The provided URL is not a valid YouTube URL
/// * `"Download failed"` - The download process encountered an error
/// * `"Permission denied"` - No write permission to the output directory
///
/// # Examples
///
/// ```rust
/// let options = DownloadOptions {
///     url: "https://youtu.be/dQw4w9WgXcQ".to_string(),
///     format_id: "best".to_string(),
///     output_path: "/home/user/downloads".to_string(),
/// };
///
/// match download_video(options).await {
///     Ok(_) => println!("Download completed successfully"),
///     Err(e) => eprintln!("Download failed: {}", e),
/// }
/// ```
#[tauri::command]
pub async fn download_video(options: DownloadOptions) -> Result<(), String> {
    // Implementation
}
````

### Code Organization

**Structure code logically:**

```rust
// commands.rs - Tauri command handlers
pub mod commands {
    pub async fn download_video(options: DownloadOptions) -> Result<(), String> { /* */ }
    pub async fn get_video_info(url: &str) -> Result<VideoInfo, String> { /* */ }
}

// models.rs - Data structures
pub mod models {
    pub struct VideoInfo { /* */ }
    pub struct DownloadOptions { /* */ }
}

// services.rs - Business logic
pub mod services {
    pub struct YoutubeService { /* */ }
    pub struct FileService { /* */ }
}
```

---

**For frontend development patterns, see the [Frontend Guide](frontend.md).**

_Last updated: December 2025_</content>
<parameter name="filePath">docs/developers/BACKEND.md
