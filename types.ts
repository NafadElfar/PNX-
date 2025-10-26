// FIX: Import React to provide the React.ReactNode type.
import React from 'react';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Recipe {
  title: string;
  category: string;
  categoryColor: string;
  imageUrl: string;
  description: string;
  ingredients: string[];
  instructions: string[];
}
