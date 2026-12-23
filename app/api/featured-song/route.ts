import { getFeaturedSong } from "@/services/youtube";

export async function GET(request: Request) {
  const previousVideoId = new URL(request.url).searchParams.get("previousVideoId") ?? "";

  try {
    const song = await getFeaturedSong(previousVideoId);
    return Response.json(song, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const missingKey = error instanceof Error && error.message === "Missing YouTube API key.";

    return Response.json(
      {
        error: missingKey
          ? "Add YOUTUBE_API_KEY to .env and restart the server."
          : "Could not load YouTube music. Check the API key and quota.",
      },
      { status: missingKey ? 500 : 502 },
    );
  }
}
