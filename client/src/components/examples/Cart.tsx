import { useState } from 'react';
import Cart, { CartItem } from '../Cart';
import { Button } from '@/components/ui/button';
import spicyWingsImg from '@assets/generated_images/Spicy_chicken_wings_dish_dbed1b6b.png';
import burgerImg from '@assets/generated_images/Gourmet_cheeseburger_with_fries_3c59afe1.png';

export default function CartExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [items, setItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Spicy Chicken Wings',
      price: 12.99,
      image: spicyWingsImg,
      quantity: 2
    },
    {
      id: '2',
      name: 'Gourmet Burger',
      price: 15.99,
      image: burgerImg,
      quantity: 1
    }
  ]);

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="h-screen">
      <Button onClick={() => setIsOpen(!isOpen)}>
        Toggle Cart
      </Button>
      <Cart
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}
