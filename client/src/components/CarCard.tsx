import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Eye, Fuel, Settings, Construction } from "lucide-react";
import type { Car } from "@shared/schema";

interface CarCardProps {
  car: Car;
  onViewDetails?: (car: Car) => void;
  onToggleFavorite?: (car: Car) => void;
}

export function CarCard({ car, onViewDetails, onToggleFavorite }: CarCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR',
    }).format(price);
  };

  const formatMileage = (mileage: number) => {
    return new Intl.NumberFormat('ar-SA').format(mileage);
  };

  return (
    <Card className="premium-card overflow-hidden hover-lift group">
      <div className="relative">
        <img
          src={car.imageUrl || "/placeholder-car.jpg"}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {car.status === "sold" && (
          <Badge className="absolute top-2 left-2 bg-red-500">مباع</Badge>
        )}
        {car.status === "reserved" && (
          <Badge className="absolute top-2 left-2 bg-yellow-500">محجوز</Badge>
        )}
      </div>
      
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-black text-foreground">
              {car.brand} {car.model}
            </h3>
            <p className="text-muted-foreground professional-text">{car.year}</p>
          </div>
          <div className="text-left">
            <div className="text-2xl font-black text-primary">
              {formatPrice(car.price)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6 text-sm text-muted-foreground professional-text">
          <div className="text-center">
            <Construction className="w-4 h-4 mx-auto mb-1 text-gray-400" />
            <div>{formatMileage(car.mileage)} كم</div>
          </div>
          <div className="text-center">
            <Fuel className="w-4 h-4 mx-auto mb-1 text-gray-400" />
            <div>{car.fuelType}</div>
          </div>
          <div className="text-center">
            <Settings className="w-4 h-4 mx-auto mb-1 text-gray-400" />
            <div>{car.transmission}</div>
          </div>
        </div>

        {car.features && car.features.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {car.features.slice(0, 3).map((feature, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {feature}
                </Badge>
              ))}
              {car.features.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{car.features.length - 3} المزيد
                </Badge>
              )}
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <Button
            className="flex-1 btn-primary"
            onClick={() => onViewDetails?.(car)}
            disabled={car.status === "sold"}
          >
            <Eye className="w-4 h-4 mr-2" />
            تفاصيل أكثر
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="px-3"
            onClick={() => onToggleFavorite?.(car)}
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
