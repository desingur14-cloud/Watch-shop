
export interface Watch {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: 'Luxury' | 'Sport' | 'Vintage' | 'Classic';
  image: string;
  description: string;
  specs: {
    movement: string;
    case: string;
    waterResistance: string;
    diameter: string;
  };
}

export interface CartItem extends Watch {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
