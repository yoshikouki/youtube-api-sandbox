import { youtube } from '@googleapis/youtube';

export default async function Home() {
  const videos = await youtube({
    version: 'v3',
    auth: process.env.YOUTUBE_API_KEY,
  }).videos.list({
    part: ['snippet', 'contentDetails', 'statistics'],
    chart: 'mostPopular',
    regionCode: 'JP',
    maxResults: 10,
    key: process.env.YOUTUBE_API_KEY,
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        {videos.data.items?.map((video) => (
          <div key={video.id} className="mb-4">
            <h2 className="text-lg font-bold">{video.snippet?.title}</h2>
            <p className="text-sm text-gray-500">{video.snippet?.channelTitle}</p>
          </div>
        ))}
      </main>
    </div>
  );
}
