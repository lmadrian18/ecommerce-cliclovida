import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StarRating({
  rating,
  size = 16,
  className,
}: {
  rating: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-label={`${rating} de 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i + 1 <= Math.round(rating);
        return (
          <Star
            key={i}
            style={{ width: size, height: size }}
            className={cn(
              filled ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"
            )}
          />
        );
      })}
    </div>
  );
}
