import React, { useState, useRef, useEffect } from 'react';
import { isTauri } from '@tauri-apps/api/core';
import { VideoInfo, PlaylistInfo } from '../types';
import { YoutubeService } from '../services/youtubeService';
import { cn } from '../lib/utils';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { XIcon, UploadIcon, LoadingIcon, DownloadIcon, InfoIcon } from './ui/icons';

interface UrlInputProps {
  onVideoInfo: (info: VideoInfo) => void;
  onPlaylistInfo: (info: PlaylistInfo) => void;
  onError: (error: string) => void;
}

export const UrlInput: React.FC<UrlInputProps> = ({ onVideoInfo, onPlaylistInfo, onError }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [pasteHighlight, setPasteHighlight] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isTauriAvailable, setIsTauriAvailable] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Check if Tauri is available
    const checkTauri = () => {
      try {
        const available = isTauri();
        setIsTauriAvailable(available);
        if (!available) {
          setErrorMessage('This application must be run within the Tauri desktop app');
        }
      } catch (_error) {
        setIsTauriAvailable(false);
        setErrorMessage('Tauri API is not available');
      }
    };

    checkTauri();
  }, []);

  const isValidYouTubeUrl = (url: string): boolean => {
    return url.includes('youtube.com') || url.includes('youtu.be');
  };

  const extractUrlFromText = (text: string): string | null => {
    // First check if it's a YouTube URL
    if (!isValidYouTubeUrl(text)) {
      return null;
    }

    // YouTube URL patterns - supports regular videos, shorts, live streams, embeds, and youtu.be
    const patterns = [
      // Standard watch URLs with parameters
      /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([^"&?/\\s]{11})/i,
      // Shorts URLs
      /(?:https?:\/\/)?(?:www\.)?youtube\.com\/shorts\/([^"&?/\\s]{11})/i,
      // Live stream URLs
      /(?:https?:\/\/)?(?:www\.)?youtube\.com\/live\/([^"&?/\\s]{11})/i,
      // Embed URLs
      /(?:https?:\/\/)?(?:www\.)?youtube\.com\/embed\/([^"&?/\\s]{11})/i,
      // youtu.be URLs
      /(?:https?:\/\/)?youtu\.be\/([^"&?/\\s]{11})/i,
      // Fallback pattern for other youtube.com URLs with v= parameter
      /(?:https?:\/\/)?(?:www\.)?youtube\.com\/.*[?&]v=([^"&?/\\s]{11})/i,
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match[1]) {
        return `https://youtu.be/${match[1]}`;
      }
    }

    return null;
  };

  const processUrl = async (inputUrl: string) => {
    const trimmedUrl = inputUrl.trim();
    if (!trimmedUrl) return;

    // Clear any previous messages
    setErrorMessage(null);

    // Check if Tauri is available
    if (!isTauriAvailable) {
      const errorMsg =
        'Tauri API is not available. Please run this application in the Tauri desktop app.';
      setErrorMessage(errorMsg);
      onError(errorMsg);
      return;
    }

    // Validate and extract YouTube URL from text
    if (!isValidYouTubeUrl(trimmedUrl)) {
      const errorMsg = 'Please enter a valid YouTube URL';
      setErrorMessage(errorMsg);
      onError(errorMsg);
      return;
    }

    setLoading(true);
    try {
      // PRIORITY: Check if it's a playlist URL FIRST (before URL extraction)
      // This ensures URLs like https://www.youtube.com/watch?v=...&list=... are detected as playlists
      const isPlaylist: boolean = await YoutubeService.isPlaylistUrl(trimmedUrl);

      if (isPlaylist) {
        // Use the original URL with playlist parameters for playlist processing
        const playlistInfo: PlaylistInfo = await YoutubeService.getPlaylistInfo(trimmedUrl);
        onPlaylistInfo(playlistInfo);
        setUrl(''); // Clear input on success
      } else {
        // Extract/normalize URL for single video processing
        const youtubeUrl = extractUrlFromText(trimmedUrl) || trimmedUrl;
        const videoInfo: VideoInfo = await YoutubeService.getVideoInfo(youtubeUrl);
        onVideoInfo(videoInfo);
        setUrl(''); // Clear input on success
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      setErrorMessage(errorMsg);
      onError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await processUrl(url);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    const text = e.dataTransfer.getData('text');

    if (text) {
      await processUrl(text);
    } else if (files.length > 0) {
      // Handle file drop (could be a .txt file with URLs)
      const file = files[0];
      if (file.type === 'text/plain') {
        const content = await file.text();
        await processUrl(content);
      }
    }
  };

  const handlePaste = async (e: React.ClipboardEvent) => {
    const pastedText = e.clipboardData.getData('text').trim();

    if (pastedText) {
      const youtubeUrl = extractUrlFromText(pastedText);

      // Process if it's a YouTube URL or input is empty
      if (youtubeUrl || !url.trim()) {
        e.preventDefault();
        setPasteHighlight(true);
        setTimeout(() => setPasteHighlight(false), 300);
        await processUrl(pastedText);
      }
      // If it's not a URL and there's existing text, let default paste happen
    }
  };

  const handleKeyDown = async (e: React.KeyboardEvent) => {
    // Handle Ctrl+V / Cmd+V for paste
    if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
      try {
        const clipboardText = await navigator.clipboard.readText();
        const trimmedText = clipboardText.trim();

        if (trimmedText) {
          const youtubeUrl = extractUrlFromText(trimmedText);
          if (youtubeUrl || !url.trim()) {
            e.preventDefault();
            setPasteHighlight(true);
            setTimeout(() => setPasteHighlight(false), 300);
            await processUrl(trimmedText);
          }
        }
      } catch (_error) {
        // Fallback to default paste behavior if clipboard access fails
        // Silently fail - browser will handle the paste normally
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Error Message */}
      {errorMessage && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <h4 className="font-semibold text-red-900 dark:text-red-100 mb-1">Error</h4>
              <p className="text-sm text-red-800 dark:text-red-200">{errorMessage}</p>
            </div>
          </div>
        </div>
      )}

      {/* URL Input */}
      <div className="relative">
        <Input
          type="url"
          value={url}
          onChange={e => setUrl(e.target.value)}
          onPaste={handlePaste}
          onKeyDown={handleKeyDown}
          placeholder="https://www.youtube.com/watch?v=..."
          disabled={loading}
          className={cn(
            'pr-12 text-lg py-4 border-2 rounded-xl transition-all duration-300',
            pasteHighlight
              ? 'border-green-500 bg-green-50 dark:bg-green-900/20 shadow-lg shadow-green-500/25'
              : 'border-slate-200 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400'
          )}
        />
        {url && (
          <button
            onClick={() => setUrl('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            <XIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Drag & Drop Zone */}
      <div
        className={cn(
          'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200',
          isDragOver
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-105'
            : 'border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="flex flex-col items-center space-y-3">
          <div
            className={cn(
              'w-16 h-16 rounded-full flex items-center justify-center transition-colors',
              isDragOver ? 'bg-blue-500' : 'bg-slate-200 dark:bg-slate-700'
            )}
          >
            <UploadIcon
              className={cn(
                'w-8 h-8',
                isDragOver ? 'text-white' : 'text-slate-500 dark:text-slate-400'
              )}
            />
          </div>
          <div>
            <p
              className={cn(
                'font-semibold text-lg',
                isDragOver
                  ? 'text-blue-700 dark:text-blue-300'
                  : 'text-slate-700 dark:text-slate-300'
              )}
            >
              {isDragOver ? 'Drop your URL here!' : 'Drop YouTube URL or click to browse'}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Supports YouTube links, playlists, and text files
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => setUrl('')}
          disabled={loading || !url}
          className="flex-1 py-3"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
          Clear
        </Button>
        <Button
          type="submit"
          onClick={handleSubmit}
          disabled={loading || !url.trim()}
          className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 shadow-sm hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-slate-400 focus:ring-offset-1 dark:focus:ring-offset-slate-800 btn-hover disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <LoadingIcon className="w-4 h-4 mr-2" />
              Analyzing...
            </>
          ) : (
            <>
              <DownloadIcon className="w-4 h-4 mr-2" />
              Get Video Info
            </>
          )}
        </Button>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt"
        className="hidden"
        onChange={async e => {
          const file = e.target.files?.[0];
          if (file) {
            const content = await file.text();
            await processUrl(content);
          }
        }}
      />

      {/* Tips */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <InfoIcon className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Pro Tips</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• Paste any YouTube URL (video, playlist, or channel)</li>
              <li>• Drag and drop URLs or text files</li>
              <li>• Use keyboard shortcuts for faster workflow</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
