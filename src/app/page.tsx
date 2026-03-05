"use client";

import { useState } from "react";
import { FadeIn, StaggerChildren, StaggerItem, TextReveal } from "@/components/motion";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { DataTable } from "@/components/dashboard/DataTable";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { CommandPalette } from "@/components/dashboard/CommandPalette";
import { AreaChart } from "@/components/charts/AreaChart";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";

const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: <DashboardIcon /> },
  { id: "analytics", label: "Analytics", icon: <ChartIcon /> },
  { id: "projects", label: "Projects", icon: <FolderIcon /> },
  { id: "settings", label: "Settings", icon: <GearIcon /> },
];

const commandItems = [
  { id: "dashboard", label: "Go to Dashboard", action: () => {}, keywords: ["home"] },
  { id: "analytics", label: "View Analytics", action: () => {}, keywords: ["charts", "data"] },
  { id: "settings", label: "Open Settings", action: () => {}, keywords: ["config", "preferences"] },
  { id: "theme", label: "Toggle Theme", description: "Switch between light and dark mode", action: () => {} },
];

const chartData = [
  { name: "Jan", value: 2400 },
  { name: "Feb", value: 1800 },
  { name: "Mar", value: 3200 },
  { name: "Apr", value: 2800 },
  { name: "May", value: 3600 },
  { name: "Jun", value: 4200 },
  { name: "Jul", value: 3800 },
];

const tableData = [
  { name: "Project Alpha", status: "Active", progress: 78, team: "Engineering" },
  { name: "Design System", status: "Review", progress: 95, team: "Design" },
  { name: "API Migration", status: "Active", progress: 42, team: "Backend" },
  { name: "Mobile App v2", status: "Planning", progress: 12, team: "Mobile" },
  { name: "Analytics Dashboard", status: "Active", progress: 65, team: "Data" },
];

const tableColumns = [
  { key: "name" as const, header: "Project", sortable: true },
  {
    key: "status" as const,
    header: "Status",
    render: (value: unknown) => {
      const status = value as string;
      const variant = status === "Active" ? "success" : status === "Review" ? "warning" : "outline";
      return <Badge variant={variant}>{status}</Badge>;
    },
  },
  {
    key: "progress" as const,
    header: "Progress",
    sortable: true,
    render: (value: unknown) => {
      const progress = value as number;
      return (
        <div className="flex items-center gap-3">
          <div className="h-1.5 w-20 rounded-full bg-surface-overlay">
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-text-secondary">{progress}%</span>
        </div>
      );
    },
  },
  { key: "team" as const, header: "Team", sortable: true },
];

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState("dashboard");

  return (
    <div className="flex h-screen bg-surface">
      <Sidebar
        items={sidebarItems}
        activeItem={activeSection}
        onSelect={setActiveSection}
        header={
          <span className="font-display text-lg font-bold tracking-tight text-text-primary">
            Acme
          </span>
        }
      />

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-8 py-10">
          {/* Header */}
          <FadeIn className="mb-10">
            <div className="flex items-end justify-between">
              <div>
                <h1 className="font-display text-3xl font-bold tracking-tight text-text-primary">
                  <TextReveal text="Good morning, Lukas" />
                </h1>
                <p className="mt-2 text-text-secondary">
                  Here&apos;s what&apos;s happening across your projects today.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="secondary" size="sm">
                  Export
                </Button>
                <Button size="sm">New Project</Button>
              </div>
            </div>
          </FadeIn>

          {/* Metrics */}
          <StaggerChildren className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <StaggerItem>
              <MetricCard
                title="Total Revenue"
                value={48250}
                prefix="$"
                change={12.5}
                sparkData={[20, 25, 18, 30, 28, 35, 42]}
              />
            </StaggerItem>
            <StaggerItem>
              <MetricCard
                title="Active Users"
                value={2847}
                change={8.2}
                sparkData={[15, 22, 18, 25, 30, 28, 35]}
              />
            </StaggerItem>
            <StaggerItem>
              <MetricCard
                title="Conversion Rate"
                value={3.24}
                suffix="%"
                change={-2.1}
                sparkData={[35, 30, 32, 28, 25, 22, 24]}
              />
            </StaggerItem>
            <StaggerItem>
              <MetricCard
                title="Avg. Session"
                value={4.8}
                suffix="m"
                change={5.3}
                sparkData={[3, 4, 3.5, 4.2, 4.5, 4.3, 4.8]}
              />
            </StaggerItem>
          </StaggerChildren>

          {/* Chart */}
          <FadeIn className="mb-10">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Revenue Overview</CardTitle>
                  <Tabs
                    tabs={[
                      { id: "7d", label: "7D" },
                      { id: "30d", label: "30D" },
                      { id: "90d", label: "90D" },
                    ]}
                    defaultTab="30d"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <AreaChart data={chartData} height={280} />
              </CardContent>
            </Card>
          </FadeIn>

          {/* Table */}
          <FadeIn>
            <Card className="p-0 overflow-hidden">
              <div className="px-6 pt-6 pb-4">
                <h2 className="font-display text-lg font-semibold tracking-tight text-text-primary">
                  Active Projects
                </h2>
              </div>
              <DataTable data={tableData} columns={tableColumns} className="border-0 rounded-none" />
            </Card>
          </FadeIn>
        </div>
      </main>

      <CommandPalette items={commandItems} />
    </div>
  );
}

/* Inline icons to avoid external dependencies */
function DashboardIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="6" height="6" rx="1" />
      <rect x="10" y="2" width="6" height="6" rx="1" />
      <rect x="2" y="10" width="6" height="6" rx="1" />
      <rect x="10" y="10" width="6" height="6" rx="1" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 16V6l4 4 4-8 6 6" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 5V15a1 1 0 001 1h12a1 1 0 001-1V7a1 1 0 00-1-1H9L7 4H3a1 1 0 00-1 1z" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="9" r="2.5" />
      <path d="M14.5 9a5.5 5.5 0 01-.3 1.8l1.5 1.2-1 1.7-1.8-.6a5.5 5.5 0 01-1.5.9L11 15.8H9l-.4-1.8a5.5 5.5 0 01-1.5-.9l-1.8.6-1-1.7 1.5-1.2A5.5 5.5 0 015.5 9a5.5 5.5 0 01.3-1.8L4.3 6l1-1.7 1.8.6A5.5 5.5 0 018.6 4L9 2.2h2l.4 1.8a5.5 5.5 0 011.5.9l1.8-.6 1 1.7-1.5 1.2a5.5 5.5 0 01.3 1.8z" />
    </svg>
  );
}
