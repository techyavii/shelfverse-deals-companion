import { Button } from "@/components/ui/button";
// import CostcoBadge from "./ui/costco-badge";

export function Hero() {
  return (
    <section className="w-full relative overflow-hidden min-h-[80vh] flex items-center justify-center">

      <div className="container flex flex-col items-center justify-center px-4 md:px-6 z-10">
        <div className="flex flex-col items-center text-center space-y-4 w-full max-w-2xl">
          {/* <CostcoBadge /> */}

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-[-0.015em] sm:text-5xl xl:text-7xl/none leading-tight">
              Shop Smarter <br />
              <span className="text-primary">Anywhere</span>, Anytime
            </h1>
            <p className="max-w-xl text-muted-foreground md:text-xl mx-auto">
              Your AI-powered shopping assistant that finds the best deals,
              tracks inventory, and optimizes your in-store and online shopping experiences.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <Button variant="hero" size="lg" className="w-full sm:w-auto cursor-target">
              Download App
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto cursor-target">
              Watch Demo →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
