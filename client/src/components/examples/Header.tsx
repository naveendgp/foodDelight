import { useState } from 'react';
import Header from '../Header';

export default function HeaderExample() {
  const [search, setSearch] = useState('');

  return (
    <Header
      cartItemCount={3}
      onCartClick={() => console.log('Cart clicked')}
      onBadgesClick={() => console.log('Badges clicked')}
      searchValue={search}
      onSearchChange={setSearch}
    />
  );
}
