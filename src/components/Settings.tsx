import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { SettingsIcon, FolderIcon, QualityIcon, ConvertIcon } from './ui/icons';
import { YoutubeService } from '../services/youtubeService';
import { AppSettings } from '../types';
import { cn } from '../lib/utils';

interface SettingsProps {
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
}

export const Settings: React.FC<SettingsProps> = ({ settings, onSettingsChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [localSettings, setLocalSettings] = useState<AppSettings>(settings);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Update local settings when props change
  useEffect(() => {
    setLocalSettings(settings);
    setError(null);
    setSuccess(null);
  }, [settings, isOpen]);

  // Check if settings have been modified
  const hasUnsavedChanges = () => {
    return (
      localSettings.downloadPath !== settings.downloadPath ||
      localSettings.preferredQuality !== settings.preferredQuality ||
      localSettings.autoConvert !== settings.autoConvert
    );
  };

  const handleSave = async () => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await YoutubeService.saveAppSettings(localSettings);
      onSettingsChange(localSettings);
      setSuccess('Settings saved successfully!');
      setTimeout(() => {
        setIsOpen(false);
        setSuccess(null);
      }, 1500);
    } catch (_error) {
      const errorMessage = _error instanceof Error ? _error.message : 'Failed to save settings';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (hasUnsavedChanges()) {
      const confirmCancel = window.confirm(
        'You have unsaved changes. Are you sure you want to cancel?'
      );
      if (!confirmCancel) return;
    }
    setLocalSettings(settings); // Reset to original settings
    setError(null);
    setSuccess(null);
    setIsOpen(false);
  };

  const handleDownloadFolderSelect = async () => {
    try {
      const path = await YoutubeService.selectDownloadFolder();
      setLocalSettings(prev => ({ ...prev, downloadPath: path }));
    } catch (_error) {
      // Silently handle folder selection errors
    }
  };

  const qualityOptions = [
    { value: 'best', label: 'Best Quality' },
    { value: '1080p', label: '1080p (Full HD)' },
    { value: '720p', label: '720p (HD)' },
    { value: '480p', label: '480p (SD)' },
    { value: '360p', label: '360p (Low)' },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          data-settings-trigger
          className="gap-2 h-8 px-3 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-0 transition-colors duration-100"
        >
          <SettingsIcon className="w-4 h-4 text-slate-600 dark:text-slate-400" />
          <span className="text-slate-700 dark:text-slate-300">Settings</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto scrollbar-hide bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-slate-200 dark:border-slate-700 modal-backdrop scale-in">
        <DialogHeader className="pb-4">
          <DialogTitle className="flex items-center gap-3 text-xl font-bold text-slate-900 dark:text-slate-100">
            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/50">
              <SettingsIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            Application Settings
          </DialogTitle>
          <DialogDescription className="text-slate-600 dark:text-slate-400 text-base">
            Configure your download preferences and application behavior.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Download Path */}
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-slate-200 dark:border-slate-700 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-3 font-semibold text-slate-900 dark:text-slate-100">
                <div className="p-1.5 rounded-md bg-green-100 dark:bg-green-900/50">
                  <FolderIcon className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
                Download Location
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Choose where downloaded files will be saved
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <Input
                  value={localSettings.downloadPath}
                  onChange={e =>
                    setLocalSettings(prev => ({ ...prev, downloadPath: e.target.value }))
                  }
                  placeholder="Enter download path"
                  className="flex-1 bg-slate-50 dark:bg-slate-700/50 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400"
                />
                <Button
                  onClick={handleDownloadFolderSelect}
                  variant="outline"
                  size="default"
                  className="bg-slate-50 dark:bg-slate-700/50 border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600/50"
                >
                  <FolderIcon className="w-4 h-4 mr-2 text-slate-600 dark:text-slate-400" />
                  Browse
                </Button>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 rounded-md">
                Default: {localSettings.downloadPath || 'System Downloads folder'}
              </p>
            </CardContent>
          </Card>

          {/* Quality Preferences */}
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-slate-200 dark:border-slate-700 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-3 font-semibold text-slate-900 dark:text-slate-100">
                <div className="p-1.5 rounded-md bg-purple-100 dark:bg-purple-900/50">
                  <QualityIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </div>
                Preferred Quality
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Set your default video quality preference
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Select
                value={localSettings.preferredQuality}
                onValueChange={(value: string) =>
                  setLocalSettings(prev => ({ ...prev, preferredQuality: value }))
                }
              >
                <SelectTrigger className="w-full bg-slate-50 dark:bg-slate-700/50 border-slate-300 dark:border-slate-600 focus:border-purple-500 dark:focus:border-purple-400 text-slate-900 dark:text-slate-100">
                  <SelectValue
                    placeholder="Select quality"
                    className="text-slate-600 dark:text-slate-300"
                  />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
                  {qualityOptions.map(option => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 focus:bg-slate-100 dark:focus:bg-slate-700 hover:text-slate-900 dark:hover:text-slate-100 focus:text-slate-900 dark:focus:text-slate-100"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Auto Convert */}
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-slate-200 dark:border-slate-700 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-3 font-semibold text-slate-900 dark:text-slate-100">
                <div className="p-1.5 rounded-md bg-orange-100 dark:bg-orange-900/50">
                  <ConvertIcon className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                </div>
                Auto Convert
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Automatically convert downloaded videos to MP4 format
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                <div className="space-y-1">
                  <Label
                    htmlFor="auto-convert"
                    className="text-sm font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Enable auto-conversion
                  </Label>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Converts WebM videos to MP4 for better compatibility
                  </p>
                </div>
                <Switch
                  id="auto-convert"
                  checked={localSettings.autoConvert}
                  onCheckedChange={checked =>
                    setLocalSettings(prev => ({ ...prev, autoConvert: checked }))
                  }
                  className="data-[state=checked]:bg-orange-500"
                />
              </div>
            </CardContent>
          </Card>

          {/* Application Info */}
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-slate-200 dark:border-slate-700 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-3">
                <div className="p-1.5 rounded-md bg-slate-100 dark:bg-slate-700/50">
                  <SettingsIcon className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                </div>
                About
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center py-2 px-3 bg-slate-50 dark:bg-slate-700/30 rounded-md">
                <span className="text-slate-600 dark:text-slate-400 font-medium">Version:</span>
                <span className="font-mono text-slate-900 dark:text-slate-100 bg-slate-200 dark:bg-slate-600 px-2 py-1 rounded text-sm">
                  1.0.0
                </span>
              </div>
              <div className="flex justify-between items-center py-2 px-3 bg-slate-50 dark:bg-slate-700/30 rounded-md">
                <span className="text-slate-600 dark:text-slate-400 font-medium">Built with:</span>
                <span className="text-slate-900 dark:text-slate-100 text-sm">
                  Tauri + React + TypeScript
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
            <p className="text-sm text-red-700 dark:text-red-300 flex items-center gap-2">
              <span className="text-red-500">⚠️</span>
              {error}
            </p>
          </div>
        )}

        {success && (
          <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
            <p className="text-sm text-green-700 dark:text-green-300 flex items-center gap-2">
              <span className="text-green-500">✅</span>
              {success}
            </p>
          </div>
        )}

        <div className="flex justify-between items-center pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            {hasUnsavedChanges() && (
              <span className="flex items-center gap-1 text-orange-600 dark:text-orange-400">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                Unsaved changes
              </span>
            )}
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleCancel}
              disabled={isLoading}
              className={cn(
                'transition-all duration-200',
                hasUnsavedChanges()
                  ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-300 dark:border-orange-700 text-orange-700 dark:text-orange-200 hover:bg-orange-100 dark:hover:bg-orange-800/30'
                  : 'bg-slate-50 dark:bg-slate-700/50 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600/50'
              )}
            >
              {hasUnsavedChanges() ? 'Discard Changes' : 'Cancel'}
            </Button>
            <Button
              onClick={handleSave}
              disabled={isLoading || !hasUnsavedChanges()}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-slate-400 disabled:to-slate-500 text-white shadow-lg hover:shadow-xl transform hover:scale-105 disabled:hover:scale-100 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                  Saving...
                </>
              ) : (
                'Save Settings'
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
