"use server";

import { revalidatePath } from "next/cache";
import { getYoutubeId, getYoutubeThumbnail } from "@/lib/utils";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

export async function getVideos() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/videos`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch");
    return await res.json();
  } catch (error) {
    console.error("Fetch Videos Error:", error);
    // Return dummy data for showcase
    return [
      {
        id: "v1",
        title: "The Sacred Aarti",
        description: "Witness the divine Ganga Aarti.",
        youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
      }
    ];
  }
}

export async function createVideo(formData: FormData) {
  try {
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const youtubeUrl = formData.get("youtubeUrl") as string;

    const videoId = getYoutubeId(youtubeUrl);
    if (!videoId) {
      return { success: false, error: "Invalid YouTube URL" };
    }

    const thumbnail = getYoutubeThumbnail(videoId);

    const res = await fetch(`${BACKEND_URL}/api/videos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        youtubeUrl,
        thumbnail,
      }),
    });

    if (!res.ok) throw new Error("Failed to create video");

    const result = await res.json();

    revalidatePath("/admin/videos");
    revalidatePath("/videos");

    return result;
  } catch (error) {
    console.error("Create Video Error:", error);
    return { success: false, error: "Failed to create video" };
  }
}

export async function deleteVideo(id: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/videos/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Failed to delete video");

    revalidatePath("/admin/videos");
    revalidatePath("/videos");

    return { success: true };
  } catch (error) {
    console.error("Delete Video Error:", error);
    return { success: false, error: "Failed to delete video" };
  }
}
