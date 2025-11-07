import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScanText, Smartphone, BrainCircuit } from "lucide-react";

export function CoreFeatures() {
  return (
    <section className="w-full py-12 md:py-24 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Built for Real Costco Shoppers
            </h2>
            <p className="text-muted-foreground md:text-xl max-w-[800px] mx-auto">
              Core features designed to streamline your warehouse shopping experience.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="feature-card">
            <CardHeader>
              <div className="feature-icon">
                <ScanText />
              </div>
              <CardTitle className="text-red-500">Data Extraction</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Leverage powerful OCR to automatically scan your receipts, effortlessly parsing items into your digital inventory for easy tracking.
              </p>
            </CardContent>
          </Card>
          <Card className="feature-card">
            <CardHeader>
              <div className="feature-icon">
                <Smartphone />
              </div>
              <CardTitle className="text-primary">User Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Enjoy a meticulously crafted app designed for intuition and clarity, creating a seamless flow from shopping list to checkout.
              </p>
            </CardContent>
          </Card>
          <Card className="feature-card">
            <CardHeader>
              <div className="feature-icon">
                <BrainCircuit />
              </div>
              <CardTitle className="text-blue-500">Smart Data</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Harness machine learning for accurate price predictions and receive personalized recommendations tailored to your shopping habits.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}