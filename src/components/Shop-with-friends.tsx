"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lamp } from "lucide-react";
import { LampContainer } from "./ui/lamp";

export function ShopWithFriendsGlow() {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          delay: 0.1,
          type: 'spring',
          stiffness: 100,
          damping: 20,
          ease: [0.42, 0, 0.58, 1],
          duration: 0.5,
        }}
        style={{ willChange: "transform, opacity" }}
        className="-mt-16 bg-clip-text text-center text-4xl font-bold tracking-tight md:text-6xl"
      >
        Shopping is better<br />
        when it's shared
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.4,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 max-w-2xl mx-auto text-center text-base md:text-lg text-muted-foreground"
      >
        Shopping isn't just about checking off lists—it's about connection.<br />
        Invite friends. Build lists together. Discover hidden deals side by side, vote on finds, chat live, and celebrate savings as a team.<br />
        <span className="font-semibold text-muted-foreground">Make every shopping trip a shared adventure with Shelfverse.</span>
      </motion.p>
      
    </LampContainer>
  );
}
