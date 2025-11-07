"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode;
  }[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"], // ✅ More natural start-end progress
  });

  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const breakpoints = content.map((_, i) => i / cardLength);
    const closest = breakpoints.reduce((acc, point, i) =>
      Math.abs(latest - point) < Math.abs(latest - breakpoints[acc]) ? i : acc
    , 0);
    setActiveCard(closest);
  });

  const backgroundGradients = [
    "linear-gradient(to bottom right, #06b6d4, #0ea5e9)",
    "linear-gradient(to bottom right, #7c3aed, #06b6d4)",
    "linear-gradient(to bottom right, #22c55e, #0ea5e9)",
  ];

  const [backgroundGradient, setBackgroundGradient] = useState(backgroundGradients[0]);

  useEffect(() => {
    setBackgroundGradient(backgroundGradients[activeCard % backgroundGradients.length]);
  }, [activeCard]);

  return (
    <motion.div
      ref={ref}
      animate={{ backgroundColor: "hsl(var(--background))" }}
      className="relative z-0 w-full rounded-xl border border-muted bg-background py-20 px-6 md:px-24"
    >
      <div className="flex flex-col lg:flex-row justify-between gap-16">
        {/* Text section */}
        <div className="flex-1 max-w-2xl ">
          {content.map((item, index) => (
            <div
              key={item.title + index}
              className={cn("my-20 transition-opacity duration-500 mb-72", {
                "opacity-100": activeCard === index,
                "opacity-40": activeCard !== index,
              })}
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">
                {item.title}
              </h2>
              <p className="text-muted-foreground text-lg">
                {item.description}
              </p>
            </div>
          ))}
          <div className="h-40" />
        </div>

        {/* Sticky visual card */}
        <div
          style={{ background: backgroundGradient }}
          className={cn(
            "sticky top-28 hidden lg:flex h-[320px] w-[320px] items-center justify-center rounded-xl shadow-xl transition-all duration-500 ease-in-out",
            contentClassName
          )}
        >
          {content[activeCard]?.content ?? null}
        </div>
      </div>
    </motion.div>
  );
};
