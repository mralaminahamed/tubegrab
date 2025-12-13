import { invoke } from '@tauri-apps/api/core';
import {
  VideoInfo,
  PlaylistInfo,
  DownloadOptions,
  DownloadProgress,
  AppSettings,
  DownloadHistoryItem,
} from '../types';

export class YoutubeService {
  static async getVideoInfo(url: string): Promise<VideoInfo> {
    return await invoke('get_video_info', { url });
  }

  static async getPlaylistInfo(url: string): Promise<PlaylistInfo> {
    return await invoke('get_playlist_info', { url });
  }

  static async isPlaylistUrl(url: string): Promise<boolean> {
    return await invoke('is_playlist_url', { url });
  }

  static async downloadVideo(options: DownloadOptions): Promise<void> {
    return await invoke('download_video', { options });
  }

  static async downloadPlaylistVideos(playlistUrl: string, outputPath: string): Promise<void> {
    return await invoke('download_playlist_videos', { playlistUrl, outputPath });
  }

  static async downloadSelectedPlaylistVideos(
    videoUrls: string[],
    outputPath: string
  ): Promise<void> {
    return await invoke('download_selected_playlist_videos', { videoUrls, outputPath });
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

  static async openDownloadsFolder(): Promise<void> {
    return await invoke('open_downloads_folder');
  }

  static async getAppSettings(): Promise<AppSettings> {
    return await invoke('get_app_settings');
  }

  static async saveAppSettings(settings: AppSettings): Promise<void> {
    return await invoke('save_app_settings', { settings });
  }

  static async saveDownloadHistory(history: DownloadHistoryItem[]): Promise<void> {
    return await invoke('save_download_history', { history });
  }

  static async loadDownloadHistory(): Promise<DownloadHistoryItem[]> {
    return await invoke('load_download_history');
  }

  static async clearDownloadHistory(): Promise<void> {
    return await invoke('clear_download_history');
  }
}
