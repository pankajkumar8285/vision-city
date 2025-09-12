"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "./utils.js";

function Tabs({ className, ...props }) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-4 w-full", className)}
      {...props}
    />
  );
}

function TabsList({ className, ...props }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "relative flex items-center justify-start gap-2 rounded-xl bg-muted/50 p-1 backdrop-blur-md shadow-sm",
        className
      )}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative z-10 inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 ease-in-out",
        "hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        "data-[state=active]:text-foreground data-[state=active]:font-semibold",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "mt-2 animate-fadeIn rounded-lg border bg-card p-4 shadow-md outline-none",
        className
      )}
      {...props}
    />
  );
}

// Add animated highlight (like a sliding pill indicator)
function TabsIndicator() {
  return (
    <span
      data-slot="tabs-indicator"
      className="absolute bottom-1 top-1 left-0 h-[calc(100%-8px)] w-[--radix-tabs-indicator-width] translate-x-[--radix-tabs-indicator-x] rounded-lg bg-primary/20 shadow-inner transition-transform duration-300 ease-in-out"
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, TabsIndicator };
