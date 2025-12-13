use serde::{Deserialize, Serialize};
use std::process::Command;
use std::sync::Mutex;
use std::fs;
use std::path::PathBuf;
use tauri::State;

// Helper function to generate YouTube thumbnail URL
fn generate_youtube_thumbnail(video_id: &str) -> String {
    // YouTube's thumbnail API automatically serves the best available quality
    // maxresdefault -> hqdefault -> mqdefault -> default
    format!("https://img.youtube.com/vi/{}/maxresdefault.jpg", video_id)
}

#[derive(Serialize, Deserialize, Clone)]
pub struct VideoFormat {
    pub format_id: String,
    pub format_note: String,
    pub ext: String,
    pub filesize: Option<u64>,
    pub vcodec: String,
    pub acodec: String,
    pub resolution: String,
    pub fps: Option<f32>,
    pub quality: String,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct VideoInfo {
    pub id: String,
    pub title: String,
    pub duration: u32,
    pub thumbnail: String,
    pub formats: Vec<VideoFormat>,
    pub uploader: String,
    pub view_count: Option<u64>,
    pub upload_date: Option<String>,
    pub description: Option<String>,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct PlaylistInfo {
    pub id: String,
    pub title: String,
    pub description: Option<String>,
    pub uploader: String,
    pub video_count: u32,
    pub videos: Vec<PlaylistVideo>,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct PlaylistVideo {
    pub id: String,
    pub title: String,
    pub duration: u32,
    pub thumbnail: String,
    pub uploader: String,
    pub url: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub view_count: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub upload_date: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub description: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub formats: Option<Vec<VideoFormat>>,
}

#[derive(Serialize, Deserialize)]
pub struct DownloadOptions {
    pub url: String,
    pub format_id: String,
    pub output_path: String,
    pub filename: Option<String>,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct DownloadProgress {
    pub status: DownloadStatus,
    pub progress: f32,
    pub speed: Option<String>,
    pub eta: Option<String>,
    pub error: Option<String>,
}

#[derive(Serialize, Deserialize, Clone)]
#[serde(rename_all = "lowercase")]
pub enum DownloadStatus {
    Idle,
    Downloading,
    Converting,
    Completed,
    Error,
    Cancelled,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct DownloadHistoryItem {
    pub id: String,
    pub title: String,
    pub url: String,
    pub timestamp: String, // ISO string
    pub status: String, // "completed", "failed", "cancelled"
}

#[derive(Serialize, Deserialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct AppSettings {
    pub download_path: String,
    pub preferred_quality: String,
    pub auto_convert: bool,
    pub download_history: Vec<DownloadHistoryItem>,
}

pub struct AppState {
    pub download_progress: Mutex<Option<DownloadProgress>>,
}

#[tauri::command]
pub async fn get_video_info(url: &str) -> Result<VideoInfo, String> {
    // Use yt-dlp from system PATH
    let output = Command::new("yt-dlp")
        .args(&["--dump-json", url])
        .output()
        .map_err(|e| {
            if e.kind() == std::io::ErrorKind::NotFound {
                format!("yt-dlp is not installed or not found in PATH. Please install yt-dlp:\n\n• macOS: brew install yt-dlp\n• Windows: winget install yt-dlp.yt-dlp\n• Linux: pip install yt-dlp\n\nOr download from: https://github.com/yt-dlp/yt-dlp/releases")
            } else {
                format!("Failed to execute yt-dlp: {}", e)
            }
        })?;

    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        return Err(format!("yt-dlp error: {}", stderr));
    }

    let json_str = String::from_utf8_lossy(&output.stdout);
    let video_info: serde_json::Value = serde_json::from_str(&json_str)
        .map_err(|e| format!("Failed to parse video info: {}", e))?;

    // Parse the JSON response into our VideoInfo struct
    let formats: Vec<VideoFormat> = video_info["formats"]
        .as_array()
        .unwrap_or(&vec![])
        .iter()
        .filter_map(|f| {
            Some(VideoFormat {
                format_id: f["format_id"].as_str()?.to_string(),
                format_note: f["format_note"].as_str().unwrap_or("").to_string(),
                ext: f["ext"].as_str()?.to_string(),
                filesize: f["filesize"].as_u64(),
                vcodec: f["vcodec"].as_str().unwrap_or("none").to_string(),
                acodec: f["acodec"].as_str().unwrap_or("none").to_string(),
                resolution: f["resolution"].as_str().unwrap_or("").to_string(),
                fps: f["fps"].as_f64().map(|f| f as f32),
                quality: f["quality"].as_str().unwrap_or("").to_string(),
            })
        })
        .collect();

    Ok(VideoInfo {
        id: video_info["id"].as_str().unwrap_or("").to_string(),
        title: video_info["title"].as_str().unwrap_or("").to_string(),
        duration: video_info["duration"].as_u64().unwrap_or(0) as u32,
        thumbnail: video_info["thumbnail"].as_str().unwrap_or("").to_string(),
        formats,
        uploader: video_info["uploader"].as_str().unwrap_or("").to_string(),
        view_count: video_info["view_count"].as_u64(),
        upload_date: video_info["upload_date"].as_str().map(|s| s.to_string()),
        description: video_info["description"].as_str().map(|s| s.to_string()),
    })
}

#[tauri::command]
pub async fn get_playlist_info(url: &str) -> Result<PlaylistInfo, String> {
    // Use yt-dlp to get playlist information
    // Using --flat-playlist for speed, but we construct thumbnails ourselves
    // --flat-playlist provides minimal info but is fast for large playlists
    let output = Command::new("yt-dlp")
        .args(&["--flat-playlist", "--dump-json", url])
        .output()
        .map_err(|e| {
            if e.kind() == std::io::ErrorKind::NotFound {
                format!("yt-dlp is not installed or not found in PATH. Please install yt-dlp:\n\n• macOS: brew install yt-dlp\n• Windows: winget install yt-dlp.yt-dlp\n• Linux: pip install yt-dlp\n\nOr download from: https://github.com/yt-dlp/yt-dlp/releases")
            } else {
                format!("Failed to execute yt-dlp: {}", e)
            }
        })?;

    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        return Err(format!("yt-dlp error: {}", stderr));
    }

    let json_str = String::from_utf8_lossy(&output.stdout);

    // Split by newlines and parse each JSON object
    let json_lines: Vec<&str> = json_str.trim().split('\n').collect();
    if json_lines.is_empty() {
        return Err("No videos found in playlist".to_string());
    }

    let mut videos = Vec::new();
    let mut playlist_id = String::new();
    let mut playlist_title = String::new();
    let mut playlist_uploader = String::new();

    for line in json_lines {
        if line.trim().is_empty() {
            continue;
        }

        let video: serde_json::Value = serde_json::from_str(line)
            .map_err(|e| format!("Failed to parse video JSON: {}", e))?;

        // Extract playlist metadata from the first video
        if videos.is_empty() {
            playlist_id = video["playlist_id"].as_str().unwrap_or("").to_string();
            playlist_title = video["playlist_title"].as_str().unwrap_or("Unknown Playlist").to_string();
            playlist_uploader = video["playlist_uploader"].as_str().unwrap_or("").to_string();
        }

        let video_id = video["id"].as_str().unwrap_or("").to_string();
        let video_title = video["title"].as_str().unwrap_or(&format!("Video {}", videos.len() + 1)).to_string();
        let duration = video["duration"].as_u64().unwrap_or(0) as u32;

        // Get thumbnail URL - prefer yt-dlp provided, fallback to constructed YouTube thumbnail
        let thumbnail = video["thumbnail"].as_str()
            .filter(|t| !t.is_empty())
            .map(|t| t.to_string())
            .unwrap_or_else(|| {
                if !video_id.is_empty() {
                    generate_youtube_thumbnail(&video_id)
                } else {
                    "".to_string()
                }
            });

        let uploader = video["uploader"].as_str().unwrap_or("").to_string();
        let url = format!("https://www.youtube.com/watch?v={}", video_id);

        // Extract additional information if available
        let view_count = video["view_count"].as_u64();
        let upload_date = video["upload_date"].as_str().map(|s| s.to_string());
        let description = video["description"].as_str().map(|s| s.to_string());

        videos.push(PlaylistVideo {
            id: video_id,
            title: video_title,
            duration,
            thumbnail,
            uploader,
            url,
            view_count,
            upload_date,
            description,
            formats: None, // Not available in flat playlist mode
        });
    }

    if videos.is_empty() {
        return Err("No videos found in playlist".to_string());
    }

    Ok(PlaylistInfo {
        id: playlist_id,
        title: playlist_title,
        description: None, // yt-dlp doesn't provide playlist description in flat mode
        uploader: playlist_uploader,
        video_count: videos.len() as u32,
        videos,
    })
}

#[tauri::command]
pub fn download_playlist_videos(
    playlist_url: &str,
    output_path: &str,
    state: State<'_, AppState>,
) -> Result<(), String> {
    // Reset progress for batch download
    {
        let mut progress = state.download_progress.lock().unwrap();
        *progress = Some(DownloadProgress {
            status: DownloadStatus::Downloading,
            progress: 0.0,
            speed: None,
            eta: None,
            error: None,
        });
    }

    // Use yt-dlp to download all videos from playlist
    let mut cmd = Command::new("yt-dlp");
    cmd.arg("-o").arg(format!("{}/%(title)s.%(ext)s", output_path));
    cmd.arg("--yes-playlist"); // Download all videos in playlist
    cmd.arg(playlist_url);

    let output = cmd.output()
        .map_err(|e| {
            if e.kind() == std::io::ErrorKind::NotFound {
                format!("yt-dlp is not installed or not found in PATH. Please install yt-dlp:\n\n• macOS: brew install yt-dlp\n• Windows: winget install yt-dlp.yt-dlp\n• Linux: pip install yt-dlp\n\nOr download from: https://github.com/yt-dlp/yt-dlp/releases")
            } else {
                format!("Failed to start playlist download: {}", e)
            }
        })?;

    if output.status.success() {
        let mut progress = state.download_progress.lock().unwrap();
        *progress = Some(DownloadProgress {
            status: DownloadStatus::Completed,
            progress: 100.0,
            speed: None,
            eta: None,
            error: None,
        });
    } else {
        let stderr = String::from_utf8_lossy(&output.stderr);
        let mut progress = state.download_progress.lock().unwrap();
        *progress = Some(DownloadProgress {
            status: DownloadStatus::Error,
            progress: 0.0,
            speed: None,
            eta: None,
            error: Some(stderr.to_string()),
        });
        return Err(format!("Playlist download failed: {}", stderr));
    }

    Ok(())
}

#[tauri::command]
pub fn download_selected_playlist_videos(
    video_urls: Vec<String>,
    output_path: &str,
    state: State<'_, AppState>,
) -> Result<(), String> {
    if video_urls.is_empty() {
        return Err("No videos selected for download".to_string());
    }

    // Reset progress for batch download
    {
        let mut progress = state.download_progress.lock().unwrap();
        *progress = Some(DownloadProgress {
            status: DownloadStatus::Downloading,
            progress: 0.0,
            speed: None,
            eta: None,
            error: None,
        });
    }

    // Use yt-dlp to download selected videos
    let mut cmd = Command::new("yt-dlp");
    cmd.arg("-o").arg(format!("{}/%(title)s.%(ext)s", output_path));

    // Add each video URL
    for url in video_urls {
        cmd.arg(url);
    }

    let output = cmd.output()
        .map_err(|e| {
            if e.kind() == std::io::ErrorKind::NotFound {
                format!("yt-dlp is not installed or not found in PATH. Please install yt-dlp:\n\n• macOS: brew install yt-dlp\n• Windows: winget install yt-dlp.yt-dlp\n• Linux: pip install yt-dlp\n\nOr download from: https://github.com/yt-dlp/yt-dlp/releases")
            } else {
                format!("Failed to start selected videos download: {}", e)
            }
        })?;

    if output.status.success() {
        let mut progress = state.download_progress.lock().unwrap();
        *progress = Some(DownloadProgress {
            status: DownloadStatus::Completed,
            progress: 100.0,
            speed: None,
            eta: None,
            error: None,
        });
    } else {
        let stderr = String::from_utf8_lossy(&output.stderr);
        let mut progress = state.download_progress.lock().unwrap();
        *progress = Some(DownloadProgress {
            status: DownloadStatus::Error,
            progress: 0.0,
            speed: None,
            eta: None,
            error: Some(stderr.to_string()),
        });
        return Err(format!("Selected videos download failed: {}", stderr));
    }

    Ok(())
}

#[tauri::command]
pub fn is_playlist_url(url: &str) -> bool {
    url.contains("list=") && (url.contains("youtube.com") || url.contains("youtu.be"))
}

#[tauri::command]
pub fn download_video(
    options: DownloadOptions,
    state: State<'_, AppState>,
) -> Result<(), String> {
    // Reset progress
    {
        let mut progress = state.download_progress.lock().unwrap();
        *progress = Some(DownloadProgress {
            status: DownloadStatus::Downloading,
            progress: 0.0,
            speed: None,
            eta: None,
            error: None,
        });
    }

    // For now, execute synchronously
    // TODO: Implement proper async downloading with progress updates
    let mut cmd = Command::new("yt-dlp");
    cmd.arg("-f").arg(&options.format_id);

    if let Some(filename) = &options.filename {
        cmd.arg("-o").arg(format!("{}/{}", options.output_path, filename));
    } else {
        cmd.arg("-o").arg(format!("{}/%(title)s.%(ext)s", options.output_path));
    }

    cmd.arg(&options.url);

    let output = cmd.output()
        .map_err(|e| {
            if e.kind() == std::io::ErrorKind::NotFound {
                format!("yt-dlp is not installed or not found in PATH. Please install yt-dlp:\n\n• macOS: brew install yt-dlp\n• Windows: winget install yt-dlp.yt-dlp\n• Linux: pip install yt-dlp\n\nOr download from: https://github.com/yt-dlp/yt-dlp/releases")
            } else {
                format!("Failed to start download: {}", e)
            }
        })?;

    if output.status.success() {
        let mut progress = state.download_progress.lock().unwrap();
        *progress = Some(DownloadProgress {
            status: DownloadStatus::Completed,
            progress: 100.0,
            speed: None,
            eta: None,
            error: None,
        });
    } else {
        let stderr = String::from_utf8_lossy(&output.stderr);
        let mut progress = state.download_progress.lock().unwrap();
        *progress = Some(DownloadProgress {
            status: DownloadStatus::Error,
            progress: 0.0,
            speed: None,
            eta: None,
            error: Some(stderr.to_string()),
        });
    }

    Ok(())
}

#[tauri::command]
pub async fn get_download_progress(state: State<'_, AppState>) -> Result<DownloadProgress, String> {
    let progress = state.download_progress.lock().unwrap();
    match &*progress {
        Some(p) => Ok(p.clone()),
        None => Ok(DownloadProgress {
            status: DownloadStatus::Idle,
            progress: 0.0,
            speed: None,
            eta: None,
            error: None,
        }),
    }
}

#[tauri::command]
pub async fn cancel_download(state: State<'_, AppState>) -> Result<(), String> {
    let mut progress = state.download_progress.lock().unwrap();
    *progress = Some(DownloadProgress {
        status: DownloadStatus::Cancelled,
        progress: 0.0,
        speed: None,
        eta: None,
        error: Some("Download cancelled by user".to_string()),
    });
    Ok(())
}

#[tauri::command]
pub async fn open_downloads_folder(_app: tauri::AppHandle) -> Result<(), String> {
    // Get the downloads folder path
    let downloads_path = get_downloads_path()?;

    // Use the opener plugin to open the folder
    tauri_plugin_opener::open_path(downloads_path, None::<&str>)
        .map_err(|e| format!("Failed to open downloads folder: {}", e))?;

    Ok(())
}

fn get_downloads_path() -> Result<String, String> {
    // Try to get the user's download directory
    #[cfg(target_os = "windows")]
    {
        use std::env;
        if let Ok(home) = env::var("USERPROFILE") {
            return Ok(format!("{}\\Downloads", home));
        }
    }

    #[cfg(target_os = "macos")]
    {
        use std::env;
        if let Ok(home) = env::var("HOME") {
            return Ok(format!("{}/Downloads", home));
        }
    }

    #[cfg(target_os = "linux")]
    {
        use std::env;
        if let Ok(home) = env::var("HOME") {
            return Ok(format!("{}/Downloads", home));
        }
    }

    // Fallback
    Ok("./Downloads".to_string())
}

#[tauri::command]
pub async fn select_download_folder(app: tauri::AppHandle) -> Result<String, String> {
    use tauri_plugin_dialog::DialogExt;

    // Open folder selection dialog
    let selected_path = app
        .dialog()
        .file()
        .set_directory(get_downloads_path().unwrap_or_else(|_| "./Downloads".to_string()))
        .blocking_pick_folder();

    match selected_path {
        Some(path) => {
            // Convert the FilePath to string
            Ok(path.to_string())
        }
        None => {
            // User cancelled the dialog, return current default path
            get_downloads_path()
        }
    }
}

fn get_settings_path() -> Result<PathBuf, String> {
    let mut path = dirs::data_dir()
        .ok_or("Could not find data directory")?;
    path.push("tubegrab");
    fs::create_dir_all(&path).map_err(|e| format!("Failed to create settings directory: {}", e))?;
    path.push("settings.json");
    Ok(path)
}

#[tauri::command]
pub async fn get_app_settings() -> Result<AppSettings, String> {
    let path = get_settings_path()?;

    if path.exists() {
        let content = fs::read_to_string(&path)
            .map_err(|e| format!("Failed to read settings: {}", e))?;
        let settings: AppSettings = serde_json::from_str(&content)
            .map_err(|e| format!("Failed to parse settings: {}", e))?;
        Ok(settings)
    } else {
        // Return default settings with proper cross-platform download path
        let default_download_path = get_downloads_path().unwrap_or_else(|_| "./Downloads".to_string());
        Ok(AppSettings {
            download_path: default_download_path,
            preferred_quality: "best".to_string(),
            auto_convert: false,
            download_history: vec![],
        })
    }
}

#[tauri::command]
pub async fn save_app_settings(settings: AppSettings) -> Result<(), String> {
    let path = get_settings_path()?;
    let content = serde_json::to_string_pretty(&settings)
        .map_err(|e| format!("Failed to serialize settings: {}", e))?;
    fs::write(&path, content)
        .map_err(|e| format!("Failed to write settings: {}", e))?;
    Ok(())
}