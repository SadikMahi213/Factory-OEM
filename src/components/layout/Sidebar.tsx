"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Factory,
  AlertTriangle,
  Users,
  FlaskConical,
  UserCog,
  Ship,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/production", label: "Production", icon: Factory },
  { href: "/delay-risk", label: "Delay Risk", icon: AlertTriangle },
  { href: "/buyers", label: "Buyers", icon: Users },
  { href: "/samples", label: "Samples", icon: FlaskConical },
  { href: "/merchandisers", label: "Merchandisers", icon: UserCog },
  { href: "/shipments", label: "Shipments", icon: Ship },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen bg-gray-950 text-white flex flex-col transition-all duration-300 border-r border-gray-800",
        collapsed ? "w-[68px]" : "w-[240px]"
      )}
    >
      {/* Logo */}
      <div className={cn("flex items-center border-b border-gray-800 h-16", collapsed ? "justify-center px-0" : "px-5")}>
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0">
            <span className="text-xs font-bold text-white">YM</span>
          </div>
          {!collapsed && (
            <div>
              <p className="text-sm font-semibold text-white leading-tight">Factory OMS</p>
              <p className="text-[10px] text-gray-500 tracking-wide">v2.0 Enterprise</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg transition-all duration-150",
                collapsed ? "justify-center h-11 w-11 mx-auto" : "px-3 py-2.5",
                isActive
                  ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/20"
                  : "text-gray-400 hover:text-white hover:bg-gray-800/60 border border-transparent"
              )}
              title={item.label}
            >
              <item.icon className={cn("shrink-0", collapsed ? "h-5 w-5" : "size-[18px]")} />
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="border-t border-gray-800 p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center h-9 rounded-lg text-gray-500 hover:text-white hover:bg-gray-800/60 transition-colors"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
}
