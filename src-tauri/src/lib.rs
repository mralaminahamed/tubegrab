mod commands;

use commands::AppState;
use std::sync::Mutex;
use tauri::menu::{Menu, MenuItem, Submenu};
use tauri::{Emitter, Manager};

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
            commands::download_selected_playlist_videos,
            commands::download_video,
            commands::get_download_progress,
            commands::cancel_download,
            commands::select_download_folder,
            commands::open_downloads_folder,
            commands::get_app_settings,
            commands::save_app_settings
        ])
        .on_menu_event(|app, event| {
            match event.id().as_ref() {
                "new_download" => {
                    let _ = app.emit("menu-new-download", ());
                }
                "open_downloads" => {
                    let _ = app.emit("menu-open-downloads", ());
                }
                "show_settings" => {
                    let _ = app.emit("menu-show-settings", ());
                }
                "show_help" => {
                    let _ = app.emit("menu-show-help", ());
                }
                "show_about" => {
                    let _ = app.emit("menu-show-about", ());
                }
                "reload" => {
                    if let Some(window) = app.get_webview_window("main") {
                        let _ = window.eval("window.location.reload()");
                    }
                }
                "quit" => {
                    app.exit(0);
                }
                _ => {}
            }
        })
        .setup(|app| {
            #[cfg(desktop)]
            {
                use tauri::Manager;

                // Create menu items
                let new_download = MenuItem::with_id(app, "new_download", "New Download", true, Some("CmdOrCtrl+N"))?;
                let open_downloads = MenuItem::with_id(app, "open_downloads", "Open Downloads Folder", true, Some("CmdOrCtrl+O"))?;
                let settings = MenuItem::with_id(app, "show_settings", "Settings...", true, Some("CmdOrCtrl+,"))?;
                let help = MenuItem::with_id(app, "show_help", "Help", true, Some("F1"))?;
                let about = MenuItem::with_id(app, "show_about", "About YouTube Video Downloader", true, None::<&str>)?;
                let reload = MenuItem::with_id(app, "reload", "Reload", true, Some("CmdOrCtrl+R"))?;
                let quit = MenuItem::with_id(app, "quit", "Quit", true, Some("CmdOrCtrl+Q"))?;

                // Create submenus
                let app_menu = Submenu::with_items(app, "YouTube Video Downloader", true, &[&about, &quit])?;
                let file_menu = Submenu::with_items(app, "File", true, &[&new_download, &open_downloads])?;
                let edit_menu = Submenu::with_items(app, "Edit", true, &[&settings])?;
                let view_menu = Submenu::with_items(app, "View", true, &[&reload])?;
                let help_menu = Submenu::with_items(app, "Help", true, &[&help])?;

                // Create main menu
                let menu = Menu::with_items(app, &[&app_menu, &file_menu, &edit_menu, &view_menu, &help_menu])?;

                // Set the menu
                app.set_menu(menu)?;

                let _window = app.get_webview_window("main").unwrap();
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
