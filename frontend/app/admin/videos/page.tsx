export const dynamic = "force-dynamic";

import { getVideos } from "@/lib/actions/videos";
import VideosClient from "@/components/admin/videos-client";

export const metadata = {
  title: "Video Management | Vihari Admin",
  description: "Manage your spiritual video library.",
};

export default async function VideosPage() {
  const videos = await getVideos();

  return (
    <div className="space-y-8">
      <VideosClient initialVideos={videos} />
    </div>
  );
}
