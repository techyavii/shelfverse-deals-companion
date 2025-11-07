import { Button } from "@/components/ui/button";

export function HowItWorks() {
  return (
    <section className="w-full py-20 md:py-32 bg-gradient-to-br from-white via-gray-50 to-blue-100 dark:from-[#18181b] dark:via-[#23272f] dark:to-[#1e293b]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                How It Works
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl">
                Get started in three simple steps and unlock the full power of smarter shopping.
              </p>
            </div>
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-md">
                  1
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">Download & Sign Up</h3>
                  <p className="text-muted-foreground text-base">
                    Create your account in just a few taps. It's quick, easy, and secure.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-md">
                  2
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">Connect Your Membership</h3>
                  <p className="text-muted-foreground text-base">
                    Link your Costco card to unlock personalized savings and smart shopping features.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-md">
                  3
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">Start Shopping Smarter</h3>
                  <p className="text-muted-foreground text-base">
                    Get immediate access to all features and start making more informed decisions today.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button variant="default" className="px-8 py-3 text-lg rounded-xl shadow-lg">Download Now</Button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="bg-secondary/60 p-8 rounded-3xl shadow-xl w-full max-w-sm flex flex-col items-center">
              <div className="aspect-square bg-muted rounded-2xl flex items-center justify-center text-muted-foreground mb-6 w-40 h-40">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-24 h-24">
                  <rect x="4" y="4" width="6" height="6" rx="1" />
                  <rect x="14" y="4" width="6" height="6" rx="1" />
                  <rect x="4" y="14" width="6" height="6" rx="1" />
                  <path d="M14 14h.01" />
                  <path d="M20 14h.01" />
                  <path d="M14 20h.01" />
                  <path d="M20 20h.01" />
                </svg>
              </div>
              <p className="text-center text-base font-medium mb-2">Scan to Download</p>
              <div className="flex gap-3 mt-2 w-full">
                <Button variant="outline" size="sm" className="w-1/2 flex items-center justify-center gap-2 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mr-2"
                  >
                    <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
                    <path d="M10 2c1 .5 2 2 2 5" />
                  </svg>
                  iOS
                </Button>
                <Button variant="outline" size="sm" className="w-1/2 flex items-center justify-center gap-2 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mr-2"
                  >
                    <path d="M3 6c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v0Z" />
                    <path d="M3 12c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v0Z" />
                    <path d="M3 18c0-1.1.9-2 2-2h6a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v0Z" />
                  </svg>
                  Android
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}