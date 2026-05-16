"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Play,
  FileBarChart,
  GitBranch,
  Brain,
  Shield,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useEventStore } from "@/stores/event-store";
import { useSSE } from "@/hooks/useSSE";
import { api } from "@/lib/api";

const NAV = [
  { section: "CONTROL", items: [
    { label: "Scenarios", href: "/studio", icon: Play },
    { label: "Report Builder", href: "/studio/kpi", icon: FileBarChart },
  ]},
  { section: "PLATFORM", items: [
    { label: "Overview", href: "/command", icon: LayoutDashboard },
    { label: "Pipelines", href: "/command/pipelines", icon: GitBranch },
    { label: "Models", href: "/command/models", icon: Brain },
    { label: "Contracts", href: "/command/contracts", icon: Shield },
  ]},
];

export function Sidebar() {
  useSSE();
  const [collapsed, setCollapsed] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const connected = useEventStore((s) => s.connected);
  const pathname = usePathname();

  const handleReset = async () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3000);
      return;
    }
    setResetting(true);
    try {
      await api.demoReset();
    } finally {
      setResetting(false);
      setConfirmReset(false);
    }
  };

  return (
    <aside className={`flex flex-col border-r border-[#1e1e2a] bg-[#08080d] transition-all ${collapsed ? "w-14" : "w-56"}`}>
      <div className="flex items-center justify-between p-3 border-b border-[#1e1e2a]">
        {!collapsed && <span className="text-xs font-bold tracking-widest text-[#888] uppercase">gStack</span>}
        <button onClick={() => setCollapsed(!collapsed)} className="p-1 text-[#555] hover:text-white">
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      <nav className="flex-1 py-2 overflow-y-auto">
        {NAV.map((group) => (
          <div key={group.section} className="mb-4">
            {!collapsed && (
              <div className="px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase text-[#555]">
                {group.section}
              </div>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 mx-1 rounded text-sm transition-colors ${
                    active ? "bg-[#1e1e2a] text-white" : "text-[#888] hover:text-white hover:bg-[#1e1e2a]/50"
                  }`}
                >
                  <Icon size={16} />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-[#1e1e2a] p-3 space-y-2">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${connected ? "bg-emerald-500 animate-pulse-dot" : "bg-red-500"}`} />
          {!collapsed && (
            <span className="text-[10px] text-[#555] uppercase tracking-wider">
              {connected ? "Connected" : "Disconnected"}
            </span>
          )}
        </div>
        {!collapsed && (
          <>
            <div className="text-[10px] text-[#555]">retail_banking</div>
            <button
              onClick={handleReset}
              disabled={resetting}
              className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded transition-colors ${
                confirmReset ? "bg-red-900/40 text-red-400" : "text-[#555] hover:text-white hover:bg-[#1e1e2a]"
              }`}
            >
              <RotateCcw size={10} className={resetting ? "animate-spin" : ""} />
              {confirmReset ? "Confirm reset?" : "Demo Reset"}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
