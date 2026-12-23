"use client";

import { useQuery } from "@tanstack/react-query";
import type { FeaturedSong } from "@/types/music";

async function fetchFeaturedSong(): Promise<FeaturedSong> {
  const previousVideoId = localStorage.getItem("featured-video-id") ?? "";
  const response = await fetch(
    `/api/featured-song?previousVideoId=${encodeURIComponent(previousVideoId)}`,
    { cache: "no-store" },
  );

  const result = (await response.json()) as FeaturedSong | { error: string };
  if (!response.ok) throw new Error("error" in result ? result.error : "Could not load music.");

  const song = result as FeaturedSong;
  localStorage.setItem("featured-video-id", song.id);

  return song;
}

export function useFeaturedSong() {
  return useQuery({
    queryKey: ["featured-song"],
    queryFn: fetchFeaturedSong,
    staleTime: 0,
    retry: false,
  });
}
