mod commands;

use commands::AppState;
use std::sync::Mutex;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_dialog::init())
        .manage(AppState {
            download_progress: Mutex::new(None),
        })
        .invoke_handler(tauri::generate_handler![
            commands::get_video_info,
            commands::get_playlist_info,
            commands::is_playlist_url,
            commands::download_playlist_videos,
            commands::download_video,
            commands::get_download_progress,
            commands::cancel_download,
            commands::select_download_folder,
            commands::get_app_settings,
            commands::save_app_settings
        ])
        .setup(|app| {
            #[cfg(desktop)]
            {
                use tauri::Manager;
                let _window = app.get_webview_window("main").unwrap();
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
