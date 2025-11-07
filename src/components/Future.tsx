import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag, Mic, Users, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Future() {
  return (
    <section className="w-full py-12 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              The Future of Smart Shopping
            </h2>
            <p className="text-muted-foreground md:text-xl max-w-[800px] mx-auto">
              We're constantly innovating to make your shopping experience smarter and more seamless. Here's a sneak peek at what's on the horizon.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="feature-card">
            <CardHeader>
              <div className="feature-icon">
                <ShoppingBag />
              </div>
              <CardTitle>AI Personal Shopper</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-muted-foreground">
                Automated shopping list generation based on your purchase history and preferences.
              </p>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                Coming Soon
              </Badge>
            </CardContent>
          </Card>
          
          <Card className="feature-card">
            <CardHeader>
              <div className="feature-icon">
                <Mic />
              </div>
              <CardTitle>Voice Shopping</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-muted-foreground">
                Experience true hands-free list management with intuitive voice commands.
              </p>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                Coming Soon
              </Badge>
            </CardContent>
          </Card>
          
          <Card className="feature-card">
            <CardHeader>
              <div className="feature-icon">
                <Users />
              </div>
              <CardTitle>Social Shopping</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-muted-foreground">
                Collaborate and share your shopping lists seamlessly with family and friends.
              </p>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                Coming Soon
              </Badge>
            </CardContent>
          </Card>
          
          <Card className="feature-card">
            <CardHeader>
              <div className="feature-icon">
                <BarChart3 />
              </div>
              <CardTitle>Advanced Analytics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-muted-foreground">
                Unlock powerful spending insights, track trends, and identify savings.
              </p>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                Coming Soon
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}