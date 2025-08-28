import { Link } from "wouter";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TourPackage } from "@/lib/types";

interface PackageCardProps {
  package: TourPackage;
}

export default function PackageCard({ package: pkg }: PackageCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-amber-500 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <Card className="overflow-hidden shadow-lg card-hover" data-testid={`package-card-${pkg.id}`}>
      <img 
        src={pkg.image} 
        alt={pkg.title}
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
            {pkg.duration}
          </span>
          <div className="flex items-center">
            {renderStars(pkg.rating)}
            <span className="ml-1 text-muted-foreground text-sm">({pkg.reviews})</span>
          </div>
        </div>
        <h3 className="text-xl font-bold text-card-foreground mb-2">{pkg.title}</h3>
        <p className="text-muted-foreground mb-4">{pkg.shortDescription}</p>
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold text-primary">
            {pkg.price}<span className="text-sm font-normal text-muted-foreground">/person</span>
          </div>
          <Button 
            asChild
            className="bg-primary text-primary-foreground hover:opacity-90"
            data-testid={`view-itinerary-${pkg.id}`}
          >
            <Link href={`/itinerary/${pkg.id}`}>
              View Itinerary
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
