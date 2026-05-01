export const dynamic = "force-dynamic";

import { getCategories } from "@/lib/actions/categories";
import CategoriesClient from "@/components/admin/categories-client";

export const metadata = {
  title: "Category Management | Vihari Admin",
  description: "Manage destination categories and subcategories.",
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-8">
      <CategoriesClient initialCategories={categories} />
    </div>
  );
}
