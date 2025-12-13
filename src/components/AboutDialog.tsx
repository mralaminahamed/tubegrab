import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { AppLogo } from './AppLogo';
import { GithubIcon, ExternalLinkIcon } from './ui/icons';
import { Separator } from './ui/separator';

interface AboutDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutDialog: React.FC<AboutDialogProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-slate-200 dark:border-slate-700">
        <DialogHeader className="text-center">
          <div className="flex justify-center mb-4">
            <AppLogo size={80} className="w-20 h-20" />
          </div>
          <DialogTitle className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            TubeGrab
          </DialogTitle>
          <DialogDescription className="text-slate-600 dark:text-slate-400">
            Version 1.0.0
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              A modern, cross-platform desktop application for downloading high-quality videos from
              YouTube. Built with React, TypeScript, and Tauri.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">Features</h4>
            <div className="grid grid-cols-2 gap-2">
              <Badge variant="secondary" className="justify-center">
                Single Videos
              </Badge>
              <Badge variant="secondary" className="justify-center">
                Playlists
              </Badge>
              <Badge variant="secondary" className="justify-center">
                Multiple Formats
              </Badge>
              <Badge variant="secondary" className="justify-center">
                Cross-platform
              </Badge>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">Technologies</h4>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">React</Badge>
              <Badge variant="outline">TypeScript</Badge>
              <Badge variant="outline">Tauri</Badge>
              <Badge variant="outline">Rust</Badge>
              <Badge variant="outline">Tailwind CSS</Badge>
            </div>
          </div>

          <Separator className="my-4" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600 dark:text-slate-400">© 2025 TubeGrab</span>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-3"
              onClick={() => window.open('https://github.com/mralaminahamed/tubegrab', '_blank')}
            >
              <GithubIcon className="w-4 h-4 mr-2" />
              GitHub
              <ExternalLinkIcon className="w-3 h-3 ml-1" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
