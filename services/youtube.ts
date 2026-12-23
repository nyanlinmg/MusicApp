import "server-only";
import type { FeaturedSong } from "@/types/music";

type YouTubeVideo = {
  id: string;
  snippet: {
    title: string;
    channelTitle: string;
    thumbnails?: {
      maxres?: { url: string };
      high?: { url: string };
      medium?: { url: string };
      default?: { url: string };
    };
  };
};

export async function getFeaturedSong(previousVideoId = ""): Promise<FeaturedSong> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) throw new Error("Missing YouTube API key.");

  const params = new URLSearchParams({
    part: "snippet",
    chart: "mostPopular",
    regionCode: process.env.YOUTUBE_REGION || "US",
    videoCategoryId: "10",
    maxResults: "10",
    key: apiKey,
  });

  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?${params}`,
    { cache: "no-store" },
  );
  if (!response.ok) throw new Error("YouTube API request failed.");

  const data = (await response.json()) as { items?: YouTubeVideo[] };
  const songs = (data.items ?? []).map((video) => ({
    id: video.id,
    title: video.snippet.title,
    artistName: video.snippet.channelTitle,
    thumbnailUrl:
      video.snippet.thumbnails?.maxres?.url ??
      video.snippet.thumbnails?.high?.url ??
      video.snippet.thumbnails?.medium?.url ??
      video.snippet.thumbnails?.default?.url ??
      `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
    trackUrl: `https://www.youtube.com/watch?v=${video.id}`,
  }));

  const differentSongs = songs.filter((song) => song.id !== previousVideoId);
  const choices = differentSongs.length ? differentSongs : songs;
  if (!choices.length) throw new Error("No YouTube music videos were found.");

  return choices[Math.floor(Math.random() * choices.length)];
}
