import { ShoppingBag, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SearchBar from './SearchBar';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onBadgesClick: () => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
}

export default function Header({ 
  cartItemCount, 
  onCartClick, 
  onBadgesClick,
  searchValue,
  onSearchChange 
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-xl">
              🍔
            </div>
            <h1 className="text-xl font-accent font-bold text-primary hidden sm:block">
              FoodHub
            </h1>
          </div>

          <div className="flex-1 max-w-md hidden md:block">
            <SearchBar 
              value={searchValue} 
              onChange={onSearchChange}
            />
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={onBadgesClick}
              className="relative"
              data-testid="button-badges"
            >
              <Award className="w-5 h-5" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={onCartClick}
              className="relative"
              data-testid="button-cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemCount > 0 && (
                <Badge 
                  className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        <div className="pb-3 md:hidden">
          <SearchBar 
            value={searchValue} 
            onChange={onSearchChange}
          />
        </div>
      </div>
    </header>
  );
}
