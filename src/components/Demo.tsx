import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";
import { useState } from "react";

export function Demo() {
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckPrices = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowResults(true);
    }, 2000);
  };

  return (
    <section className="w-full py-12 md:py-24 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
          <div className="space-y-2">
            <h2 className="text-3xl tracking-tighter sm:text-4xl md:text-5xl">
              See It In Action
            </h2>
            <p className="text-muted-foreground md:text-xl max-w-[800px] mx-auto">
              Experience how our price checker works in real-time. Find savings instantly with our interactive demo.
            </p>
          </div>
        </div>
        <div className="max-w-md mx-auto space-y-6">
          <Card className="shadow-md border-none hover:shadow-lg transition-all duration-300 hover-scale">
            <CardHeader>
              <CardTitle className="text-xl">Price Checker</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="item-name">
                  Item Name
                </label>
                <Input
                  id="item-name"
                  placeholder="Kirkland Signature Organic Eggs"
                  className="w-full transition-all duration-200 focus:scale-[1.02]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Costco Location
                </label>
                <Select>
                  <SelectTrigger className="w-full transition-all duration-200 hover:border-primary/50">
                    <SelectValue placeholder="San Francisco, CA" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sf">San Francisco, CA</SelectItem>
                    <SelectItem value="la">Los Angeles, CA</SelectItem>
                    <SelectItem value="sd">San Diego, CA</SelectItem>
                    <SelectItem value="ny">New York, NY</SelectItem>
                    <SelectItem value="ch">Chicago, IL</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full transition-all duration-300 hover:scale-105"
                onClick={handleCheckPrices}
                disabled={isLoading}
              >
                {isLoading ? "Checking..." : "Check Prices"}
              </Button>
            </CardFooter>
          </Card>

          {showResults && (
            <Card className="shadow-md border-none animate-fade-in">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Kirkland Signature Organic Eggs</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-2xl font-bold">$8.99</span>
                      <span className="text-sm text-muted-foreground">at Costco</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="flex items-center gap-1 bg-primary/10 text-primary hover:bg-primary/20">
                    <CheckCircle size={12} />
                    In Stock
                  </Badge>
                </div>

                <div className="bg-primary/10 rounded-lg p-4 mb-4 animate-scale-in">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-1">You save</p>
                    <p className="text-3xl font-bold text-primary">$4.50</p>
                    <p className="text-sm text-muted-foreground">compared to the cheapest competitor.</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">Competitor Pricing</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
                      <span>Walmart</span>
                      <span className="font-semibold">$13.49</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
                      <span>Safeway</span>
                      <span className="font-semibold">$14.99</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
                      <span>Target</span>
                      <span className="font-semibold">$13.79</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}

// import { PlaceholdersAndVanishInput } from "./ui/placeholders-and-vanish-input";
 
// export function Demo() {
//   const placeholders = [
//     "What's the first rule of Fight Club?",
//     "Who is Tyler Durden?",
//     "Where is Andrew Laeddis Hiding?",
//     "Write a Javascript method to reverse a string",
//     "How to assemble your own PC?",
//   ];
 
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     console.log(e.target.value);
//   };
//   const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     console.log("submitted");
//   };
//   return (
//     <div className="h-[40rem] flex flex-col justify-center  items-center px-4">
//       <h2 className="mb-10 sm:mb-20 text-xl text-center sm:text-5xl dark:text-white text-black">
//         See It In Action
//       </h2>
//       <PlaceholdersAndVanishInput
//         placeholders={placeholders}
//         onChange={handleChange}
//         onSubmit={onSubmit}
//       />
//     </div>
//   );
// }