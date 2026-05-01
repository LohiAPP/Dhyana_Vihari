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
    return [];
  }
}

export async function getDestinationById(id: string) {
  if (!id || id === "undefined" || id === "null") return null;
  
  try {
    const res = await fetch(`${BACKEND_URL}/api/destinations/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error(`[Destinations Action] Error fetching destination with ID ${id}:`, error);
    return null;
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
