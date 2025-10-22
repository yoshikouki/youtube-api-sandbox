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
      <div>
        {videos.data.items?.map((video) => (
          <a
            key={video.id}
            className="mb-4"
            href={urls.youtube.video(video.contentDetails?.videoId || "")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2 className="text-lg font-bold">{video.snippet?.title}</h2>
            <div>
              {video.snippet?.description && (
                <p className="text-sm text-gray-500">
                  {video.snippet.description}
                </p>
              )}
            </div>
            <div>
              {video.snippet?.thumbnails?.default && (
                <img
                  src={video.snippet.thumbnails.default.url}
                  alt={video.snippet?.title}
                />
              )}
            </div>
            <a
              className="text-sm text-gray-500"
              href={urls.youtube.channel(video.snippet?.channelId || "")}
              target="_blank"
              rel="noopener noreferrer"
            >
              {video.snippet?.channelTitle}
            </a>
            <div>Published at: {video.snippet?.publishedAt}</div>
          </a>
        ))}
      </div>
    </main>
  );
}
