import { invoke } from '@tauri-apps/api/core';
import { VideoInfo, DownloadOptions, DownloadProgress, AppSettings } from '../types';

export class YoutubeService {
  static async getVideoInfo(url: string): Promise<VideoInfo> {
    return await invoke('get_video_info', { url });
  }

  static async downloadVideo(options: DownloadOptions): Promise<void> {
    return await invoke('download_video', { options });
  }

  static async getDownloadProgress(): Promise<DownloadProgress> {
    return await invoke('get_download_progress');
  }

  static async cancelDownload(): Promise<void> {
    return await invoke('cancel_download');
  }

  static async selectDownloadFolder(): Promise<string> {
    return await invoke('select_download_folder');
  }

  static async getAppSettings(): Promise<AppSettings> {
    return await invoke('get_app_settings');
  }

  static async saveAppSettings(settings: AppSettings): Promise<void> {
    return await invoke('save_app_settings', { settings });
  }
}