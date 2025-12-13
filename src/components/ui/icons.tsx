import React from 'react';

// Import and re-export Lucide icons for consistent usage
import {
  Check,
  X,
  Loader2,
  User,
  Eye,
  Upload,
  Settings,
  Download,
  AlertTriangle,
  AlertCircle,
  XCircle,
  Info,
  RefreshCw,
  Play,
  Clock,
  CheckCircle,
  Folder,
  BarChart3,
  ArrowUpDown,
  Target,
  Music,
  Monitor,
  Headphones,
  ChevronDown,
  ChevronRight,
  Minus,
  Maximize,
  Trash2,
  Keyboard,
  Github,
  ExternalLink,
} from 'lucide-react';

// Re-export all icons
export {
  Check,
  X,
  Loader2,
  User,
  Eye,
  Upload,
  Settings,
  Download,
  AlertTriangle,
  AlertCircle,
  XCircle,
  Info,
  RefreshCw,
  Play,
  Clock,
  CheckCircle,
  Folder,
  BarChart3,
  ArrowUpDown,
  Target,
  Music,
  Monitor,
  Headphones,
  ChevronDown,
  ChevronRight,
  Minus,
  Maximize,
  Trash2,
  Keyboard,
  Github,
  ExternalLink,
};

// Alias some icons for backward compatibility
export const CheckIcon = Check;
export const XIcon = X;
export const LoadingIcon = Loader2;
export const UserIcon = User;
export const EyeIcon = Eye;
export const UploadIcon = Upload;
export const SettingsIcon = Settings;
export const DownloadIcon = Download;
export const AlertIcon = AlertTriangle;
export const AlertCircleIcon = AlertCircle;
export const CancelIcon = XCircle;
export const InfoIcon = Info;
export const RefreshIcon = RefreshCw;
export const PlayIcon = Play;
export const ClockIcon = Clock;
export const CheckCircleIcon = CheckCircle;
export const FolderIcon = Folder;
export const QualityIcon = BarChart3;
export const ConvertIcon = ArrowUpDown;
export const TargetIcon = Target;
export const MusicIcon = Music;
export const MonitorIcon = Monitor;
export const AudioIcon = Headphones;
export const ChevronDownIcon = ChevronDown;
export const ChevronRightIcon = ChevronRight;
export const MinusIcon = Minus;
export const MaximizeIcon = Maximize;
export const TrashIcon = Trash2;
export const KeyboardIcon = Keyboard;
export const GithubIcon = Github;
export const ExternalLinkIcon = ExternalLink;
export const CalendarIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);
