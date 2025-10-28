import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export interface FilterOption {
  id: string;
  label: string;
  icon: string;
}

interface FilterChipsProps {
  filters: FilterOption[];
  activeFilter: string;
  onFilterChange: (filterId: string) => void;
  suggestedFilters?: string[];
}

export default function FilterChips({ 
  filters, 
  activeFilter, 
  onFilterChange,
  suggestedFilters = [] 
}: FilterChipsProps) {
  return (
    <div className="space-y-3">
      {suggestedFilters.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-muted-foreground">Suggested for you:</span>
          {suggestedFilters.map(filterId => {
            const filter = filters.find(f => f.id === filterId);
            if (!filter) return null;
            return (
              <Badge 
                key={filter.id}
                className="cursor-pointer"
                onClick={() => onFilterChange(filter.id)}
                data-testid={`badge-suggested-${filter.id}`}
              >
                <span className="mr-1">{filter.icon}</span>
                {filter.label}
              </Badge>
            );
          })}
        </div>
      )}
      
      <div className="flex gap-2 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
        {filters.map((filter) => (
          <Button
            key={filter.id}
            variant={activeFilter === filter.id ? 'default' : 'outline'}
            className="snap-start shrink-0 min-w-24"
            onClick={() => onFilterChange(filter.id)}
            data-testid={`button-filter-${filter.id}`}
          >
            <span className="mr-2">{filter.icon}</span>
            {filter.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
