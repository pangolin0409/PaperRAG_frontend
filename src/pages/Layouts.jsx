import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { BookOpen, Search, Database, Settings, Brain } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "研究助理",
    url: createPageUrl("research"),
    icon: Search,
  },
  {
    title: "論文管理", 
    url: createPageUrl("papers"),
    icon: BookOpen,
  },
  {
    title: "資料庫狀態",
    url: createPageUrl("database"),
    icon: Database,
  },
];

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex w-full bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-200 bg-white flex flex-col">
        <div className="border-b border-slate-100 p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-lg">研究論文助理</h2>
            <p className="text-xs text-slate-500">AI-Powered Research Tool</p>
          </div>
        </div>

        <nav className="p-4 flex-1">
          {navigationItems.map((item) => (
            <Link
              key={item.title}
              to={item.url}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg mb-1 transition-all duration-200 ${
                location.pathname === item.url
                  ? "bg-blue-50 text-blue-700 border-r-2 border-blue-500"
                  : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.title}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col bg-slate-50">
        <div className="flex-1 overflow-auto">{children}</div>
      </main>
    </div>
  );
}