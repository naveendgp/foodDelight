import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Plus } from "lucide-react";

export interface FoodItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  videoUrl: string;
}

interface FoodCardProps {
  item: FoodItem;
  onViewVideo: (item: FoodItem) => void;
  onAddToCart: (item: FoodItem) => void;
}

export default function FoodCard({ item, onViewVideo, onAddToCart }: FoodCardProps) {
  return (
    <Card 
      className="overflow-hidden transition-all duration-200 hover:shadow-lg group"
      data-testid={`card-food-${item.id}`}
    >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
          data-testid={`img-food-${item.id}`}
        />
        <Badge 
          className="absolute top-2 right-2 font-accent text-xs"
          data-testid={`badge-category-${item.id}`}
        >
          {item.category}
        </Badge>
      </div>
      
      <div className="p-4">
        <h3 
          className="font-semibold text-lg mb-1 truncate" 
          data-testid={`text-name-${item.id}`}
        >
          {item.name}
        </h3>
        <p 
          className="text-xl font-bold text-primary mb-4" 
          data-testid={`text-price-${item.id}`}
        >
          ${item.price.toFixed(2)}
        </p>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onViewVideo(item)}
            data-testid={`button-video-${item.id}`}
          >
            <Play className="w-4 h-4 mr-1" />
            Video
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={() => onAddToCart(item)}
            data-testid={`button-add-${item.id}`}
          >
            <Plus className="w-4 h-4 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </Card>
  );
}
