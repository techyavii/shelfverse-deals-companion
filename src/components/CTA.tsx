import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="w-full py-12 md:py-24 bg-primary/10">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Ready to Revolutionize How You Shop?
            </h2>
            <p className="text-muted-foreground md:text-xl max-w-[800px] mx-auto">
              Download Shelfverse today and start making smarter shopping choices. Save time, money, and stress—every time you shop.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button variant="hero" size="lg">
              Get Started — It's Free
            </Button>
            <Button variant="outline" size="lg">
              Learn More →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
