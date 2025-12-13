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

interface SettingsProps {
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
}

export const Settings: React.FC<SettingsProps> = ({ settings, onSettingsChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [localSettings, setLocalSettings] = useState<AppSettings>(settings);
  const [isLoading, setIsLoading] = useState(false);

  // Update local settings when props change
  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await YoutubeService.saveAppSettings(localSettings);
      onSettingsChange(localSettings);
      setIsOpen(false);
    } catch (error) {
      console.error('Failed to save settings:', error);
      // Could add error toast here
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setLocalSettings(settings); // Reset to original settings
    setIsOpen(false);
  };

  const handleDownloadFolderSelect = async () => {
    try {
      const path = await YoutubeService.selectDownloadFolder();
      setLocalSettings(prev => ({ ...prev, downloadPath: path }));
    } catch (error) {
      console.error('Failed to select download folder:', error);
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
        <Button variant="outline" size="sm" className="gap-2">
          <SettingsIcon className="w-4 h-4" />
          Settings
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <SettingsIcon className="w-5 h-5" />
            Application Settings
          </DialogTitle>
          <DialogDescription>
            Configure your download preferences and application behavior.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Download Path */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <FolderIcon className="w-4 h-4" />
                Download Location
              </CardTitle>
              <CardDescription>Choose where downloaded files will be saved</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2">
                <Input
                  value={localSettings.downloadPath}
                  onChange={e =>
                    setLocalSettings(prev => ({ ...prev, downloadPath: e.target.value }))
                  }
                  placeholder="Enter download path"
                  className="flex-1"
                />
                <Button onClick={handleDownloadFolderSelect} variant="outline" size="default">
                  <FolderIcon className="w-4 h-4 mr-2" />
                  Browse
                </Button>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Default: {localSettings.downloadPath || 'System Downloads folder'}
              </p>
            </CardContent>
          </Card>

          {/* Quality Preferences */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <QualityIcon className="w-4 h-4" />
                Preferred Quality
              </CardTitle>
              <CardDescription>Set your default video quality preference</CardDescription>
            </CardHeader>
            <CardContent>
              <Select
                value={localSettings.preferredQuality}
                onValueChange={(value: string) =>
                  setLocalSettings(prev => ({ ...prev, preferredQuality: value }))
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select quality" />
                </SelectTrigger>
                <SelectContent>
                  {qualityOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Auto Convert */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <ConvertIcon className="w-4 h-4" />
                Auto Convert
              </CardTitle>
              <CardDescription>
                Automatically convert downloaded videos to MP4 format
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="auto-convert" className="text-sm font-medium">
                    Enable auto-conversion
                  </Label>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Converts WebM videos to MP4 for better compatibility
                  </p>
                </div>
                <Switch
                  id="auto-convert"
                  checked={localSettings.autoConvert}
                  onCheckedChange={checked =>
                    setLocalSettings(prev => ({ ...prev, autoConvert: checked }))
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Application Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">About</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">Version:</span>
                <span className="font-mono">0.1.0</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">Built with:</span>
                <span>Tauri + React + TypeScript</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
