export interface VideoInfo {
  id: string;
  title: string;
  duration: number;
  thumbnail: string;
  formats: VideoFormat[];
  uploader: string;
  view_count?: number;
  upload_date?: string;
  description?: string;
}

export interface VideoFormat {
  format_id: string;
  format_note: string;
  ext: string;
  filesize?: number;
  vcodec: string;
  acodec: string;
  resolution: string;
  fps?: number;
  quality: string;
}

export interface DownloadOptions {
  url: string;
  format_id: string;
  output_path: string;
  filename?: string;
}

export type DownloadStatus = 'downloading' | 'converting' | 'completed' | 'error' | 'cancelled';

export interface DownloadProgress {
  status: DownloadStatus;
  progress: number;
  speed?: string;
  eta?: string;
  error?: string;
}

export interface PlaylistInfo {
  id: string;
  title: string;
  description?: string;
  uploader: string;
  video_count: number;
  videos: PlaylistVideo[];
}

export interface PlaylistVideo {
  id: string;
  title: string;
  duration: number;
  thumbnail: string;
  uploader: string;
  url: string;
  view_count?: number;
  upload_date?: string;
  description?: string;
  formats?: VideoFormat[];
}

export interface DownloadHistoryItem {
  id: string;
  title: string;
  url: string;
  timestamp: Date;
  status: 'completed' | 'failed' | 'cancelled';
}

export interface AppSettings {
  downloadPath: string;
  preferredQuality: string;
  autoConvert: boolean;
  downloadHistory: DownloadHistoryItem[];
}
