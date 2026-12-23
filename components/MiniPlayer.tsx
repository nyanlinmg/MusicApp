"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, ChevronUp, Maximize2, Pause, Play } from "lucide-react";
import type { FeaturedSong } from "@/types/music";

type MiniPlayerProps = {
  song: FeaturedSong;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlayback: () => void;
  onExpand: () => void;
  onSeek: (time: number) => void;
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

export default function MiniPlayer({
  song,
  isPlaying,
  currentTime,
  duration,
  onTogglePlayback,
  onExpand,
  onSeek,
}: MiniPlayerProps) {
  const [collapsed, setCollapsed] = useState(false);

  if (!song.id) return null;

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        aria-label="Open music player"
        className="fixed bottom-4 right-4 z-50 flex size-12 items-center justify-center rounded-full border border-white/10 bg-[#1b1924] text-white shadow-xl transition-colors hover:bg-violet-700"
      >
        <ChevronUp size={20} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-2 right-2 z-50 mx-auto flex max-w-3xl items-center gap-2 rounded-2xl border border-white/10 bg-[#1b1924]/95 p-2 text-white shadow-2xl backdrop-blur-md sm:left-4 sm:right-4 sm:gap-5 sm:p-5">
      <Image
        src={song.thumbnailUrl}
        alt=""
        width={64}
        height={64}
        className="size-10 shrink-0 rounded-lg object-cover sm:size-16"
      />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold sm:text-lg" title={song.title}>{song.title}</p>
        <p className="truncate text-xs text-zinc-400 sm:text-sm" title={song.artistName}>{song.artistName}</p>
        <div className="mt-2 flex items-center gap-2 text-[10px] text-zinc-400 sm:text-xs">
          <span>{formatTime(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={duration || 1}
            value={Math.min(currentTime, duration || 1)}
            onChange={(event) => onSeek(Number(event.target.value))}
            aria-label="Song progress"
            className="h-1 min-w-0 flex-1 cursor-pointer accent-violet-500"
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onTogglePlayback}
        aria-label={isPlaying ? "Pause song" : "Play song"}
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white transition-colors hover:bg-violet-500 sm:size-12"
      >
        {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
      </button>

      <button
        type="button"
        onClick={onExpand}
        aria-label="Open song player"
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/10 hover:text-white sm:size-12"
      >
        <Maximize2 size={19} />
      </button>

      <button
        type="button"
        onClick={() => setCollapsed(true)}
        aria-label="Collapse music player"
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white sm:size-12"
      >
        <ChevronDown size={20} />
      </button>
    </div>
  );
}
