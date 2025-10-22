import { youtube } from "@googleapis/youtube";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

const youtubeClient = youtube({
  version: "v3",
  auth: process.env.YOUTUBE_API_KEY,
});

type PageProps = {
  params: Promise<{
    videoId: string;
  }>;
};

const formatPublishedAt = (publishedAt?: string | null) => {
  if (!publishedAt) {
    return "";
  }

  const timestamp = Date.parse(publishedAt);

  if (Number.isNaN(timestamp)) {
    return publishedAt;
  }

  return new Date(timestamp).toLocaleString();
};

export default async function VideoPage({ params }: PageProps) {
  const { videoId } = await params;

  const response = await youtubeClient.videos.list({
    id: [videoId],
    part: ["snippet", "status"],
  });

  const video = response.data.items?.[0];

  if (!video) {
    notFound();
  }

  const title = video.snippet?.title ?? "YouTube Video";
  const description = video.snippet?.description ?? "";
  const channelTitle = video.snippet?.channelTitle ?? "";
  const publishedAt = formatPublishedAt(video.snippet?.publishedAt);
  const privacyStatus = video.status?.privacyStatus ?? "";

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-start bg-white py-16 px-4 text-black dark:bg-black dark:text-white">
      サンプルページ
      <section className="flex w-full max-w-4xl flex-col items-center gap-6 sm:items-start">
        <h1 className="text-3xl font-bold">{title}</h1>
        <div className="relative w-full overflow-hidden rounded-lg border border-gray-200 shadow-lg dark:border-gray-700">
          <div style={{ paddingTop: "56.25%" }} />
          <iframe
            className="absolute left-0 top-0 h-full w-full border-0"
            src={`https://www.youtube.com/embed/${videoId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <dl className="w-full text-sm text-gray-700 dark:text-gray-300">
          {channelTitle && (
            <div className="mb-2">
              <dt className="font-semibold">Channel</dt>
              <dd>{channelTitle}</dd>
            </div>
          )}
          {publishedAt && (
            <div className="mb-2">
              <dt className="font-semibold">Published</dt>
              <dd>{publishedAt}</dd>
            </div>
          )}
          {privacyStatus && (
            <div className="mb-2">
              <dt className="font-semibold">Privacy</dt>
              <dd className="capitalize">{privacyStatus}</dd>
            </div>
          )}
        </dl>
        {description && (
          <article className="w-full whitespace-pre-wrap rounded-md border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
            {description}
          </article>
        )}
      </section>
    </main>
  );
}
