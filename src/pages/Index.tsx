import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problems } from "@/components/Problems";
import HeroScrollDemo from "@/components/ui/container-scroll-animation-demo";
import  Features from "@/components/Features";
import { CoreFeatures } from "@/components/CoreFeatures";
import { HowItWorks } from "@/components/HowItWorks";
import { Demo } from "@/components/Demo";
import { Future } from "@/components/Future";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import WishlistModal from "@/components/WishlistModal";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { ShopWithFriendsGlow } from "@/components/Shop-with-friends";
import { StickyScrollRevealDemo } from "@/components/StickyScrollReveal";

const Index = () => {
  return (
    <div className="flex min-h-screen max-md:px-4 flex-col bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-[#18181b] dark:via-[#23272f] dark:to-[#1e293b]">
      <Navbar />
      <BackgroundBeams/>
      <main className="flex-1">
        <Hero />
        <Problems />
        <ShopWithFriendsGlow />
        <StickyScrollRevealDemo />
        <Features />
        {/* <CoreFeatures /> */}
        {/* <HowItWorks /> */}
        {/* <Demo /> */}
        {/* <Future /> */}
        <CTA />
      </main>
      <Footer />
      <WishlistModal />
    </div>
  );
};

export default Index;
