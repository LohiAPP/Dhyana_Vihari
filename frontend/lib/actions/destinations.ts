"use server";

import { revalidatePath } from "next/cache";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

export async function getDestinations() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/destinations`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch");
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch destinations:", error);
    // Return dummy data for frontend showcase
    return [
      {
        id: "1",
        name: "Varanasi Spiritual Tour",
        description: "Experience the ancient city of light.",
        image: "/varanasi.png",
        location: "Varanasi, UP",
        rating: 4.9,
        size: "large",
        isEvent: true,
        eventDate: new Date().toISOString(),
        categories: [],
        subcategories: []
      },
      {
        id: "2",
        name: "Himalayan Retreat",
        description: "Find peace in the mountains.",
        image: "/hero_temple_sunrise_1776141990068.png",
        location: "Rishikesh, UK",
        rating: 4.8,
        size: "medium",
        isEvent: false,
        categories: [],
        subcategories: []
      }
    ];
  }
}

export async function getDestinationById(id: string) {
  if (!id || id === "undefined" || id === "null") return null;
  
  try {
    const res = await fetch(`${BACKEND_URL}/api/destinations/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Fetch failed");
    return await res.json();
  } catch (error) {
    console.error(`[Destinations Action] Error fetching destination with ID ${id}:`, error);
    // Return dummy data for showcase
    return {
      id: id,
      name: id === "1" ? "Varanasi Spiritual Tour" : "Himalayan Retreat",
      description: "<p>Experience the divine energy of this sacred place. Participate in ancient rituals, find deep peace, and connect with your spiritual self.</p>",
      image: id === "1" ? "/varanasi.png" : "/hero_temple_sunrise_1776141990068.png",
      location: id === "1" ? "Varanasi, UP" : "Rishikesh, UK",
      rating: 4.9,
      size: "large",
      isEvent: id === "1",
      eventDate: new Date().toISOString(),
      categories: [],
      subcategories: []
    };
  }
}

export async function createDestination(formData: FormData) {
  try {
    // We can pass FormData directly to fetch
    const res = await fetch(`${BACKEND_URL}/api/destinations`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || "Failed to create");
    }

    const result = await res.json();

    revalidatePath("/");
    revalidatePath("/admin/destinations");
    revalidatePath("/destinations");

    return result;
  } catch (error: any) {
    console.error("Create Destination Error:", error);
    return { success: false, error: error.message || "Failed to create destination" };
  }
}

export async function updateDestination(id: string, formData: FormData) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/destinations/${id}`, {
      method: "PUT",
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || "Failed to update");
    }

    const result = await res.json();

    revalidatePath("/");
    revalidatePath("/admin/destinations");
    revalidatePath("/destinations");
    revalidatePath(`/destinations/${id}`);

    return result;
  } catch (error: any) {
    console.error("Update Destination Error:", error);
    return { success: false, error: error.message || "Failed to update destination" };
  }
}

export async function deleteDestination(id: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/destinations/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Failed to delete");

    revalidatePath("/");
    revalidatePath("/admin/destinations");

    return { success: true };
  } catch (error) {
    console.error("Delete Destination Error:", error);
    return { success: false, error: "Failed to delete destination" };
  }
}

export async function syncFromStatic(showcaseData: any[]) {
  // Not needed in backend segregation, or could be implemented if necessary.
  return { success: true };
}
