"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AudioLines, Pause, Play, Search } from "lucide-react";
import MiniPlayer from "@/components/MiniPlayer";
import { useFeaturedSong } from "@/hooks/useFeaturedSong";
import type { FeaturedSong } from "@/types/music";

type YouTubePlayer = {
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  pauseVideo: () => void;
  playVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
};

type YouTubePlayerOptions = {
  events: {
    onReady: (event: { target: YouTubePlayer }) => void;
    onStateChange: (event: { data: number }) => void;
  };
};

declare global {
  interface Window {
    YT?: {
      Player?: new (iframe: HTMLIFrameElement, options: YouTubePlayerOptions) => YouTubePlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

const emptySong: FeaturedSong = {
  id: "",
  title: "Your featured song will appear here",
  artistName: "",
  thumbnailUrl: "",
  trackUrl: "",
};

function isVideoPlaying(state: number) {
  // Show the pause control while YouTube is buffering a requested play.
  return state === 1 || state === 3;
}

export default function FeaturedSongHero() {
  const { data, isPending, isError } = useFeaturedSong();
  const [playerOpen, setPlayerOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const song = data ?? emptySong;

  const createYouTubePlayer = useCallback(() => {
    const YouTube = window.YT;
    if (typeof YouTube?.Player !== "function" || !iframeRef.current || playerRef.current) return;

    playerRef.current = new YouTube.Player(iframeRef.current, {
      events: {
        onReady: ({ target }) => {
          playerRef.current = target;
          setPlayerReady(true);
          setIsPlaying(isVideoPlaying(target.getPlayerState()));
        },
        onStateChange: ({ data: state }) => setIsPlaying(isVideoPlaying(state)),
      },
    });
  }, []);

  useEffect(() => {
    if (!playerOpen) return;

    if (typeof window.YT?.Player === "function") {
      createYouTubePlayer();
      return;
    }

    window.onYouTubeIframeAPIReady = createYouTubePlayer;

    const scriptUrl = "https://www.youtube.com/iframe_api";
    if (!document.querySelector(`script[src="${scriptUrl}"]`)) {
      const script = document.createElement("script");
      script.src = scriptUrl;
      script.async = true;
      document.head.appendChild(script);
    }

    return () => {
      if (window.onYouTubeIframeAPIReady === createYouTubePlayer) {
        window.onYouTubeIframeAPIReady = undefined;
      }
    };
  }, [playerOpen, createYouTubePlayer]);

  useEffect(() => {
    if (!playerReady) return;

    const updateProgress = () => {
      const player = playerRef.current;
      if (!player) return;

      setCurrentTime(player.getCurrentTime());
      setDuration(player.getDuration());
      // Keep both play buttons in sync with the real YouTube player state.
      setIsPlaying(isVideoPlaying(player.getPlayerState()));
    };

    updateProgress();
    const timer = window.setInterval(updateProgress, 500);
    return () => window.clearInterval(timer);
  }, [playerReady]);

  function togglePlayback() {
    if (!song.id) return;

    if (!playerOpen) {
      setPlayerOpen(true);
      return;
    }

    if (isPlaying) playerRef.current?.pauseVideo();
    else playerRef.current?.playVideo();
  }

  function seekTo(time: number) {
    playerRef.current?.seekTo(time, true);
  }

  function expandPlayer() {
    if (!playerOpen) {
      setPlayerOpen(true);
    }

    document.getElementById("featured-player")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <>
      <section className="relative isolate min-h-[70vh] overflow-hidden bg-[#171130] px-6 py-14 text-white sm:px-10 lg:px-16 lg:py-20">
        {song.thumbnailUrl && (
          <Image
            src={song.thumbnailUrl}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            priority
            className="absolute inset-0 z-0 scale-105 object-cover opacity-50 blur-md"
          />
        )}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#171130]/85 via-[#171130]/55 to-[#171130]/20" />

        <div className="relative z-10 mx-auto grid min-h-[calc(70vh-10rem)] max-w-[1688px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_456px] lg:gap-16">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-violet-300">TRENDING SONG</p>
            <h1 className="mt-4 font-heading text-5xl font-bold tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              {isPending ? "Loading song..." : song.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-lg text-zinc-300">
              {song.thumbnailUrl ? (
                <Image
                  src={song.thumbnailUrl}
                  alt={`${song.artistName} video thumbnail`}
                  width={52}
                  height={52}
                  className="size-13 rounded-full object-cover"
                />
              ) : (
                <span className="flex size-13 items-center justify-center rounded-full bg-white/10 text-violet-200">
                  <AudioLines size={23} />
                </span>
              )}
              <span>{song.artistName || "Artist"}</span>
            </div>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-zinc-300">
              Music video from YouTube.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={togglePlayback}
                disabled={!song.id || isPending}
                className="inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-2xl bg-violet-600 px-7 py-4 text-lg font-bold transition-colors hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                {isPlaying ? "Pause" : "Play Now"}
              </button>

              <div
                aria-label="Song search design preview"
                className="flex min-w-0 flex-1 gap-3"
              >
                <div className="flex min-h-14 min-w-0 flex-1 items-center rounded-2xl bg-zinc-100 px-5 text-base text-zinc-500 sm:px-7 sm:text-lg">
                  Search for a song or artist...
                </div>
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-violet-600 text-white">
                  <Search size={24} />
                </div>
              </div>
            </div>

            {song.trackUrl && (
              <p className="mt-5 text-sm text-violet-200">
                Video from YouTube |{" "}
                <a href={song.trackUrl} target="_blank" rel="noopener noreferrer" className="underline">
                  Open video
                </a>
              </p>
            )}

            {isError && (
              <p className="mt-4 text-sm text-violet-200">
                Could not load YouTube music. Check the API key and quota.
              </p>
            )}
          </div>

          <div
            id="featured-player"
            className="relative mx-auto aspect-square w-full max-w-[456px] overflow-hidden rounded-3xl bg-gradient-to-br from-violet-900 to-violet-500 shadow-2xl shadow-violet-950/40"
          >
            {playerOpen && song.id ? (
              <>
                <iframe
                  ref={iframeRef}
                  src={`https://www.youtube-nocookie.com/embed/${song.id}?autoplay=1&rel=0&enablejsapi=1`}
                  title={`${song.title} by ${song.artistName}`}
                  allow="autoplay; encrypted-media; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 size-full border-0"
                />
              </>
            ) : song.thumbnailUrl ? (
              <Image
                src={song.thumbnailUrl}
                alt={`${song.title} video thumbnail`}
                fill
                sizes="(min-width: 1024px) 456px, 90vw"
                className="object-cover"
              />
            ) : (
              <div className="flex size-full items-center justify-center">
                <AudioLines size={88} strokeWidth={2.5} className="text-white" />
              </div>
            )}
          </div>
        </div>
      </section>

      <MiniPlayer
        song={song}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        onTogglePlayback={togglePlayback}
        onExpand={expandPlayer}
        onSeek={seekTo}
      />
    </>
  );
}
