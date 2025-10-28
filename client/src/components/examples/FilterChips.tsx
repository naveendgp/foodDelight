import { useState } from 'react';
import FilterChips from '../FilterChips';

export default function FilterChipsExample() {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filters = [
    { id: 'all', label: 'All', icon: '🍽️' },
    { id: 'spicy', label: 'Spicy', icon: '🌶️' },
    { id: 'sweet', label: 'Sweet', icon: '🍰' },
    { id: 'healthy', label: 'Healthy', icon: '🥗' },
    { id: 'comfort', label: 'Comfort', icon: '🍕' }
  ];

  return (
    <div className="p-4 max-w-2xl">
      <FilterChips
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        suggestedFilters={['spicy', 'comfort']}
      />
    </div>
  );
}
