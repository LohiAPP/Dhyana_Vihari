"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Map, 
  Settings, 
  LogOut,
  ExternalLink,
  ChevronRight,
  Layers,
  Video
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const sidebarLinks = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Inquiries", href: "/admin/inquiries", icon: MessageSquare },
  { name: "Categories", href: "/admin/categories", icon: Layers },
  { name: "Videos", href: "/admin/videos", icon: Video },
  { name: "Destinations", href: "/admin/destinations", icon: Map },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  // If we're on the login page, don't show the sidebar
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = () => {
    document.cookie = "admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0 shadow-sm">
        <div className="p-8 border-b border-gray-50">
          <Link href="/admin" className="flex flex-col">
            <span className="font-bold text-xl tracking-tight text-gray-900 uppercase">Vihari Admin</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mt-1">Management Console</span>
          </Link>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center justify-between w-full p-4 rounded-xl transition-all group",
                  isActive 
                    ? "bg-blue-50 text-blue-600 shadow-sm shadow-blue-100" 
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <div className="flex items-center gap-4">
                  <link.icon size={20} className={isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-900"} />
                  <span className="text-sm font-semibold">{link.name}</span>
                </div>
                {isActive && <ChevronRight size={14} />}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 space-y-4">
          <Link 
            href="/" 
            target="_blank"
            className="flex items-center gap-3 w-full p-4 text-gray-400 hover:text-gray-900 text-sm font-medium transition-colors"
          >
            <ExternalLink size={18} />
            View Website
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full p-4 text-red-400 hover:text-red-600 text-sm font-medium transition-colors border-t border-gray-50 pt-6"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 px-10 flex items-center justify-end sticky top-0 z-10">
            <div className="flex items-center gap-4">
               <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">Administrator</p>
                  <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Active Session</p>
               </div>
               <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-bold">
                  A
               </div>
            </div>
        </header>
        <div className="p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
