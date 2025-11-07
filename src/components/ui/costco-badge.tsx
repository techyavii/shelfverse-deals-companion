// components/CostcoBadge.tsx
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

export default function CostcoBadge() {
  return (
    <Badge
      variant="secondary"
      className="flex items-center bg-transparent gap-2 px-3 py-1 text-sm text-gray-700 border border-primary hover:bg-primary/10 transition-colors"
    >
      <Sparkles className="w-4 h-4" />
      Official Costco Support
    </Badge>
  );
}
