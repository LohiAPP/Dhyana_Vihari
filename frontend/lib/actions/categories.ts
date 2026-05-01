"use server";

import { revalidatePath } from "next/cache";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

export async function getCategories() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/categories`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch");
    return await res.json();
  } catch (error) {
    console.error("Fetch Categories Error:", error);
    return [
      { id: "c1", name: "Temples", subcategories: [] },
      { id: "c2", name: "Retreats", subcategories: [] }
    ];
  }
}

export async function getCategoryById(id: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/categories/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("Fetch Category Error:", error);
    return null;
  }
}

export async function createCategory(name: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/categories`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    if (!res.ok) throw new Error("Failed to create");

    const result = await res.json();

    revalidatePath("/admin/destinations");
    revalidatePath("/admin/categories");

    return result;
  } catch (error) {
    console.error("Create Category Error:", error);
    return { success: false, error: "Failed to create category" };
  }
}

export async function updateCategory(id: string, name: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/categories/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    if (!res.ok) throw new Error("Failed to update");

    const result = await res.json();

    revalidatePath("/admin/destinations");
    revalidatePath("/admin/categories");
    revalidatePath("/destinations");

    return result;
  } catch (error) {
    console.error("Update Category Error:", error);
    return { success: false, error: "Failed to update category" };
  }
}

export async function deleteCategory(id: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/categories/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Failed to delete");

    revalidatePath("/admin/destinations");
    revalidatePath("/admin/categories");

    return { success: true };
  } catch (error) {
    console.error("Delete Category Error:", error);
    return { success: false, error: "Failed to delete category" };
  }
}

export async function createSubcategory(categoryId: string, name: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/subcategories`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, categoryId }),
    });

    if (!res.ok) throw new Error("Failed to create");

    const result = await res.json();

    revalidatePath("/admin/destinations");
    revalidatePath("/admin/categories");

    return result;
  } catch (error) {
    console.error("Create Subcategory Error:", error);
    return { success: false, error: "Failed to create subcategory" };
  }
}

export async function updateSubcategory(id: string, name: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/subcategories/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    if (!res.ok) throw new Error("Failed to update");

    const result = await res.json();

    revalidatePath("/admin/destinations");
    revalidatePath("/admin/categories");

    return result;
  } catch (error) {
    console.error("Update Subcategory Error:", error);
    return { success: false, error: "Failed to update subcategory" };
  }
}

export async function deleteSubcategory(id: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/subcategories/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Failed to delete");

    revalidatePath("/admin/destinations");
    revalidatePath("/admin/categories");

    return { success: true };
  } catch (error) {
    console.error("Delete Subcategory Error:", error);
    return { success: false, error: "Failed to delete subcategory" };
  }
}
