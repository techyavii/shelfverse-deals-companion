"use client";

import { motion } from "framer-motion";
import { Box, Lock, Search, Settings, Sparkles, Crown } from "lucide-react";

const featureIcons = {
  tagging: <Box className="h-5 w-5 text-primary dark:text-neutral-400" />,
  location: <Settings className="h-5 w-5 text-primary dark:text-neutral-400" />,
  csv: <Search className="h-5 w-5 text-primary dark:text-neutral-400" />,
  qr: <Lock className="h-5 w-5 text-primary dark:text-neutral-400" />,
  inventory: <Sparkles className="h-5 w-5 text-primary dark:text-neutral-400" />,
  print: <Crown className="h-5 w-5 text-primary dark:text-neutral-400" />,
};

const leftFeatures = [
  {
    icon: featureIcons.tagging,
    title: "Real-Time Inventory",
    description: "Track live item availability across different warehouse locations.",
  },
  {
    icon: featureIcons.location,
    title: "Price Intelligence",
    description: "Compare prices, track historical data, and get the best value.",
  },
  {
    icon: featureIcons.csv,
    title: "Optimized Routes",
    description: "Navigate the store efficiently with a personalized path.",
  },
];

const rightFeatures = [
  {
    icon: featureIcons.qr,
    title: "Deal Alerts",
    description: "Receive personalized notifications for price drops and offers.",
  },
  {
    icon: featureIcons.inventory,
    title: "Shopping Lists",
    description: "Create, manage, and share smart lists organized by aisle.",
  },
  {
    icon: featureIcons.print,
    title: "Member Benefits",
    description: "Easily access exclusive savings, rewards, and fuel benefits.",
  },
];

// Animation variants for the feature cards (without transition)
const cardVariants = {
  offscreen: { opacity: 0, y: 40, scale: 0.97 },
  onscreen: { opacity: 1, y: 0, scale: 1 },
};

export default function Features() {
  return (
    <section className="w-full py-16 md:py-28 bg-gradient-to-br from-white dark:from-[#18181b] dark:via-[#23272f] dark:to-[#1e293b] overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div className="flex flex-col items-center justify-center space-y-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Smart Shopping, Simplified
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover the features that make Shelfverse your ultimate shopping companion.
          </p>
        </div>

        {/* Features and Phone Mockup */}
        <div className="w-full flex justify-center min-h-[70vh] items-center max-md:py-8 mt-10">
          <div className="flex flex-row max-md:flex-col gap-8 xl:gap-20 items-center justify-center max-w-7xl w-full px-4">
            
            {/* Left Features */}
            <div className="flex flex-col gap-12 flex-1 max-w-xs">
              {leftFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center text-center rounded-xl bg-white/70 dark:bg-neutral-900/70 shadow-md py-6 px-5"
                  initial="offscreen"
                  whileInView="onscreen"
                  viewport={{ once: true, amount: 0.6 }}
                  variants={cardVariants}
                  transition={{ type: "spring", stiffness: 70, damping: 18, duration: 0.4 }}
                >
                  <span className="mb-2">{feature.icon}</span>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-neutral-300 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Phone Mockup */}
            <div className="relative flex-shrink-0 max-md:hidden">
              <div className="relative mx-auto border-gray-800 dark:border-neutral-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl">
                <div className="w-[148px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute" />
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[124px] rounded-s-lg" />
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[178px] rounded-s-lg" />
                <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[17px] top-[142px] rounded-e-lg" />
                <div className="rounded-[2rem] overflow-hidden w-[272px] h-[572px] bg-white dark:bg-gray-800 shadow-lg">
                  <img
                    src="https://ppl-ai-file-upload.s3.amazonaws.com/web/direct-files/attachments/images/84057968/7dd977f6-44de-48fc-9320-a63a3499005e/image.jpg"
                    alt="App screenshot"
                    className="w-[272px] h-[572px] object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Features */}
            <div className="flex flex-col gap-12 flex-1 max-w-xs">
              {rightFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center text-center rounded-xl bg-white/70 dark:bg-neutral-900/70 shadow-md py-6 px-5"
                  initial="offscreen"
                  whileInView="onscreen"
                  viewport={{ once: true, amount: 0.6 }}
                  variants={cardVariants}
                  transition={{ type: "spring", stiffness: 70, damping: 18, duration: 0.4 }}
                >
                  <span className="mb-2">{feature.icon}</span>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-neutral-300 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
