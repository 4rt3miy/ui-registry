'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TabsPreview() {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="grid h-auto w-full grid-cols-3">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="metrics">Metrics</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="rounded-lg border bg-card p-6">
        <h3 className="text-lg font-semibold">Team overview</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Monitor performance at a glance with active projects and members.
        </p>
      </TabsContent>
      <TabsContent value="metrics" className="rounded-lg border bg-card p-6">
        <h3 className="text-lg font-semibold">Key metrics</h3>
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          <li>• 1.2k monthly active users</li>
          <li>• 18% conversion rate</li>
          <li>• 98.5% uptime</li>
        </ul>
      </TabsContent>
      <TabsContent value="settings" className="rounded-lg border bg-card p-6">
        <h3 className="text-lg font-semibold">Workspace settings</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Configure billing, notifications, and integrations for your team.
        </p>
      </TabsContent>
    </Tabs>
  );
}






