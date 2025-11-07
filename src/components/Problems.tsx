import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Clock, BadgeDollarSign } from "lucide-react";

export function Problems() {
  return (
    <section className="w-full py-12 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Why Traditional Warehouse Shopping Is Broken
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card className="border-none shadow-sm bg-card">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <ShoppingCart className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Poor Planning</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Impulse buys and forgotten items lead to budget overruns. Plan your trip with precision and stick to your list.
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-card">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Wasted Time</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Endless wandering through crowded aisles looking for one item. We guide you to exactly what you need, fast.
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-card">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <BadgeDollarSign className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Missed Deals</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                The best in-store deals are often hidden or easy to miss. Our app ensures you never overlook a key saving opportunity.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

  );
}