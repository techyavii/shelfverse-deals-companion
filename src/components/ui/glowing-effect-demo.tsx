"use client";

import { Box, Lock, Search, Settings, Sparkles, Crown } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";

export default function GlowingEffectDemo() {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <GridItem
        icon={<Box className="h-5 w-5 text-black dark:text-neutral-400" />}
        title="Real-Time Inventory"
        description="Track live item availability across different warehouse locations."
      />
      <GridItem
        icon={<Settings className="h-5 w-5 text-black dark:text-neutral-400" />}
        title="Price Intelligence"
        description="Compare prices, track historical data, and get the best value."
      />
      <GridItem
        icon={<Search className="h-5 w-5 text-black dark:text-neutral-400" />}
        title="Optimized Routes"
        description="Navigate the store efficiently with a personalized path."
      />
      <GridItem
        icon={<Lock className="h-5 w-5 text-black dark:text-neutral-400" />}
        title="Deal Alerts"
        description="Receive personalized notifications for price drops and offers."
      />
      <GridItem
        icon={<Sparkles className="h-5 w-5 text-black dark:text-neutral-400" />}
        title="Shopping Lists"
        description="Create, manage, and share smart lists organized by aisle."
      />
      <GridItem
        icon={<Crown className="h-5 w-5 text-black dark:text-neutral-400" />}
        title="Member Benefits"
        description="Easily access exclusive savings, rewards, and fuel benefits."
      />
    </ul>
  );
}

function GridItem({ icon, title, description }) {
  return (
    <li className="min-h-[14rem] list-none">
      <div className="relative h-full rounded-2xl border p-2 md:rounded-3xl md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
        <div className="border-0.75 relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 md:p-6 dark:shadow-[0px_0px_27px_0px_#2D2D2D]">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border border-gray-200 dark:border-gray-600 p-2 bg-gray-50 dark:bg-neutral-800">
              {icon}
            </div>
            <div className="space-y-3">
              <h3 className="pt-0.5 font-sans text-xl font-semibold text-black md:text-2xl dark:text-white">
                {title}
              </h3>
              <h2 className="font-sans text-sm text-black md:text-base dark:text-neutral-400">
                {description}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </li>

    
  );
}
