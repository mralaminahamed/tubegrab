mod commands;

use commands::{AppState, DownloadProgress};
use std::sync::Mutex;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage(AppState {
            download_progress: Mutex::new(None),
        })
        .invoke_handler(tauri::generate_handler![
            commands::get_video_info,
            commands::download_video,
            commands::get_download_progress,
            commands::cancel_download,
            commands::select_download_folder
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
