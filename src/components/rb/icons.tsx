// Tiny shim so the React Bits components (which use Hugeicons) draw with the lucide icons already in this project.
import type { ComponentType, CSSProperties } from "react";
import { ArrowDown, ArrowUp, Check, ChevronDown, Code, FileArchive, FileText, File as FileIcon, PenTool, Folder, Image as ImageIcon, Music, Presentation, Sparkles, StickyNote, Table, Video } from "lucide-react";

export type IconSvgElement = ComponentType<{ size?: number | string; strokeWidth?: number | string; color?: string; className?: string; style?: CSSProperties }>;

export function HugeiconsIcon({ icon: Icon, size = 16, strokeWidth = 1.8, color, className, style }: { icon: IconSvgElement; size?: number | string; strokeWidth?: number | string; color?: string; className?: string; style?: CSSProperties }) {
  return <Icon size={size} strokeWidth={strokeWidth} color={color} className={className} style={style} aria-hidden="true" />;
}

export const ArrowDown01Icon = ChevronDown;
export const ArrowDownIcon = ArrowDown;
export const SparklesIcon = Sparkles;
export const Tick02Icon = Check;
export const ArrowUp02Icon = ArrowUp;
export const CodeIcon = Code;
export const FigmaIcon = PenTool;
export const File01Icon = FileIcon;
export const FileZipIcon = FileArchive;
export const Folder01Icon = Folder;
export const Image01Icon = ImageIcon;
export const MusicNote01Icon = Music;
export const Note01Icon = StickyNote;
export const Pdf01Icon = FileText;
export const Presentation01Icon = Presentation;
export const Table01Icon = Table;
export const Video01Icon = Video;
