"use client";

import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";
import { Phone, Users, RefreshCw, ShoppingCart } from "lucide-react";

const content = [
  {
    title: "Introducing Price Matching",
    description:
      "We check prices for you! Shelfverse instantly compares your selected product with current prices from leading retailers using our real-time API integration.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-500 to-green-700 text-white text-lg font-semibold rounded-xl">
        <RefreshCw className="w-6 h-6 mr-2" />
        Real-Time Price Checks
      </div>
    ),
  },
  {
    title: "Automatic Suggestions",
    description:
      "Whenever a better deal is found, we’ll let you know. You’ll see side-by-side comparisons so you can make smarter shopping decisions.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-lime-400 to-emerald-500 text-white text-lg font-semibold rounded-xl">
        <ShoppingCart className="w-6 h-6 mr-2" />
        Smarter Shopping Alerts
      </div>
    ),
  },
  {
    title: "Track Savings Instantly",
    description:
      "As you shop, we calculate how much money you’re saving through price matching. It’s shopping that’s actually rewarding.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-400 to-orange-500 text-white text-lg font-semibold rounded-xl">
        $ You Just Saved!
      </div>
    ),
  },
  {
    title: "Verified Retail Integration",
    description:
      "We partner directly with top retailers to ensure our pricing data is always accurate and up to date — straight from the source.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-lg font-semibold rounded-xl">
        🛒 Retail Verified
      </div>
    ),
  },
];

export function StickyScrollRevealDemo() {
  return (
    <section className="w-full bg-background py-20">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-16 text-foreground leading-snug">
          Try the Shelfverse Experience
        </h2>
        <StickyScroll content={content} contentClassName="mx-auto" />
      </div>
    </section>
  );
}
