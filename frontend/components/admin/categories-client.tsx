"use client";

import { useState } from "react";
import { 
  Plus, 
  Layers, 
  ChevronDown, 
  Edit2, 
  Trash2, 
  MoreVertical,
  PlusCircle,
  Tag
} from "lucide-react";
import { deleteCategory, deleteSubcategory } from "@/lib/actions/categories";
import CategoryModal from "@/components/admin/category-modal";
import SubcategoryModal from "@/components/admin/subcategory-modal";

interface CategoriesClientProps {
  initialCategories: any[];
}

export default function CategoriesClient({ initialCategories }: CategoriesClientProps) {
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isSubcategoryModalOpen, setIsSubcategoryModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<any>(null);
  const [parentCategory, setParentCategory] = useState<any>(null);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const toggleExpand = (id: string) => {
    setExpandedCategories(prev => 
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
  };

  const handleAddCategory = () => {
    setSelectedCategory(null);
    setIsCategoryModalOpen(true);
  };

  const handleEditCategory = (cat: any) => {
    setSelectedCategory(cat);
    setIsCategoryModalOpen(true);
  };

  const handleAddSubcategory = (cat: any) => {
    setParentCategory(cat);
    setSelectedSubcategory(null);
    setIsSubcategoryModalOpen(true);
  };

  const handleEditSubcategory = (cat: any, sub: any) => {
    setParentCategory(cat);
    setSelectedSubcategory(sub);
    setIsSubcategoryModalOpen(true);
  };

  const handleDeleteCategory = async (id: string) => {
    if (confirm("Are you sure? This will delete all associated subcategories.")) {
      await deleteCategory(id);
    }
  };

  const handleDeleteSubcategory = async (id: string) => {
    if (confirm("Delete this subcategory?")) {
      await deleteSubcategory(id);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Category Architecture</h1>
          <p className="text-gray-500 mt-2">Manage spiritual paths and their detailed sub-classifications.</p>
        </div>
        <button 
          onClick={handleAddCategory}
          suppressHydrationWarning
          className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold shadow-lg hover:bg-gray-800 transition-all active:scale-[0.98]"
        >
          <Plus size={18} /> New Category
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {initialCategories.length === 0 ? (
           <div className="py-24 text-center border-2 border-dashed border-gray-100 rounded-[2rem] bg-white">
             <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-200 mb-4">
               <Layers size={32} />
             </div>
             <p className="text-gray-400 font-medium italic">No categories established yet...</p>
           </div>
        ) : (
          initialCategories.map((cat) => {
            const isExpanded = expandedCategories.includes(cat.id);
            return (
              <div key={cat.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-500">
                <div className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                   <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => toggleExpand(cat.id)}>
                      <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                        <Tag size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg leading-tight">{cat.name}</h3>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                          {cat._count?.destinations || 0} Destinations • {cat.subcategories?.length || 0} Subcategories
                        </p>
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleAddSubcategory(cat)}
                        suppressHydrationWarning
                        className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                        title="Add Subcategory"
                      >
                         <PlusCircle size={18} />
                      </button>
                      <button 
                        onClick={() => handleEditCategory(cat)}
                        suppressHydrationWarning
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      >
                         <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDeleteCategory(cat.id)}
                        suppressHydrationWarning
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      >
                         <Trash2 size={18} />
                      </button>
                      <button 
                         onClick={() => toggleExpand(cat.id)}
                         suppressHydrationWarning
                         className={`p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`}
                      >
                         <ChevronDown size={18} />
                      </button>
                   </div>
                </div>

                {isExpanded && (
                   <div className="px-6 pb-6 pt-2 border-t border-gray-50 bg-gray-50/20">
                      <div className="space-y-2">
                         {cat.subcategories?.length === 0 ? (
                            <p className="text-xs text-gray-400 italic py-4 text-center">No subcategories defined.</p>
                         ) : (
                           cat.subcategories.map((sub: any) => (
                              <div key={sub.id} className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl hover:shadow-md hover:border-blue-100 transition-all duration-300">
                                 <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                                    <span className="text-sm font-semibold text-gray-700">{sub.name}</span>
                                 </div>
                                 <div className="flex items-center gap-1">
                                    <button 
                                      onClick={() => handleEditSubcategory(cat, sub)}
                                      suppressHydrationWarning
                                      className="p-1.5 text-gray-300 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all"
                                    >
                                       <Edit2 size={14} />
                                    </button>
                                    <button 
                                      onClick={() => handleDeleteSubcategory(sub.id)}
                                      suppressHydrationWarning
                                      className="p-1.5 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-md transition-all"
                                    >
                                       <Trash2 size={14} />
                                    </button>
                                 </div>
                              </div>
                           ))
                         )}
                      </div>
                   </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <CategoryModal 
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        category={selectedCategory}
      />

      <SubcategoryModal 
        isOpen={isSubcategoryModalOpen}
        onClose={() => setIsSubcategoryModalOpen(false)}
        subcategory={selectedSubcategory}
        parentCategory={parentCategory}
      />
    </div>
  );
}
