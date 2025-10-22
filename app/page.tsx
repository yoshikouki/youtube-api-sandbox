import Image from "next/image";
import Link from "next/link";
import { youtube } from "@googleapis/youtube";
import { CopyJsonButton } from "./CopyJsonButton";
const youtubeClient = youtube({
  version: "v3",
  auth: process.env.YOUTUBE_API_KEY,
});

const urls = {
  youtube: {
    channel: (channelId: string) =>
      `https://www.youtube.com/channel/${channelId}`,
    video: (videoId: string) => `https://www.youtube.com/watch?v=${videoId}`,
  },
};

export default async function Home() {
  const videos = await youtubeClient.playlistItems.list({
    playlistId: process.env.YOUTUBE_PLAYLIST_ID,
    part: ["snippet", "contentDetails"],
  });

  return (
    <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-start py-32 px-16 bg-white dark:bg-black sm:items-start">
      <h1 className="mb-8 text-4xl font-bold">
        {videos.data.items?.length} Videos
      </h1>
      <CopyJsonButton data={videos.data} />
      <div className="w-full">
        {videos.data.items?.map((video) => {
          const videoId = video.contentDetails?.videoId;

          if (!videoId) {
            return null;
          }

          const thumbnailInfo =
            video.snippet?.thumbnails?.maxres ??
            video.snippet?.thumbnails?.standard ??
            video.snippet?.thumbnails?.high ??
            video.snippet?.thumbnails?.medium ??
            video.snippet?.thumbnails?.default ??
            null;

          return (
            <article
              key={video.id ?? videoId}
              className="mb-6 rounded-md border border-gray-200 p-4 shadow-sm transition hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600"
            >
              <Link
                className="block"
                href={`/videos/${videoId}`}
                prefetch={false}
              >
                <h2 className="text-lg font-bold">{video.snippet?.title}</h2>
                {thumbnailInfo && (
                  <Image
                    className="mt-3 h-auto w-full rounded-md"
                    src={thumbnailInfo.url}
                    alt={video.snippet?.title ?? "Video thumbnail"}
                    width={thumbnailInfo.width ?? 640}
                    height={thumbnailInfo.height ?? 360}
                    priority={false}
                  />
                )}
              </Link>
              {video.snippet?.description && (
                <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                  {video.snippet.description}
                </p>
              )}
              <div className="mt-3 flex flex-col gap-1 text-sm text-gray-500 dark:text-gray-400">
                <a
                  className="underline"
                  href={urls.youtube.video(videoId)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch on YouTube
                </a>
                <a
                  className="underline"
                  href={urls.youtube.channel(video.snippet?.channelId || "")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {video.snippet?.channelTitle}
                </a>
                <span>Published at: {video.snippet?.publishedAt}</span>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
