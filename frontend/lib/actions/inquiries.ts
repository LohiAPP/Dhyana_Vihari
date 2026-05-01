"use server";

import { revalidatePath } from "next/cache";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

export async function getInquiries() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/inquiries`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch");
    return await res.json();
  } catch (error) {
    console.error("Fetch Inquiries Error:", error);
    return [];
  }
}

export async function createInquiry(data: {
  name: string;
  email: string;
  phone: string;
  destination?: string;
  message?: string;
}) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error("Failed to create inquiry");

    const result = await res.json();

    revalidatePath("/admin/inquiries");
    revalidatePath("/admin");

    return result;
  } catch (error) {
    console.error("Create Inquiry Error:", error);
    return { success: false, error: "Failed to submit inquiry" };
  }
}

export async function getStats() {
  try {
    // We can fetch destinations and inquiries to compute stats, or create a backend endpoint for stats.
    // Let's just fetch them and compute here for simplicity, or create a backend endpoint?
    // Let's create a backend endpoint for stats in the next step, or just fetch both.
    // Fetching both is easy.
    const [destinationsRes, inquiriesRes] = await Promise.all([
      fetch(`${BACKEND_URL}/api/destinations`, { cache: "no-store" }),
      fetch(`${BACKEND_URL}/api/inquiries`, { cache: "no-store" }),
    ]);

    if (!destinationsRes.ok || !inquiriesRes.ok) {
      throw new Error("Failed to fetch stats data");
    }

    const destinations = await destinationsRes.json();
    const inquiries = await inquiriesRes.json();

    const newInquiries = inquiries.filter((i: any) => i.status === "new").length;

    return {
      inquiryCount: inquiries.length,
      destinationCount: destinations.length,
      newInquiries,
    };
  } catch (error) {
    console.error("Fetch Stats Error:", error);
    return {
      inquiryCount: 0,
      destinationCount: 0,
      newInquiries: 0,
    };
  }
}
