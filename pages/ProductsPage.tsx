import React, { useState, useMemo } from 'react';
import { PRODUCTS_DATA, COMPANY_INFO } from '../constants';
import { Product, CartItem } from '../types';

const ProductCard: React.FC<{
  product: Product;
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
}> = ({ product, quantity, onQuantityChange }) => {
  const isAdded = quantity > 0;
  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 border-2 ${isAdded ? 'border-brand-gold shadow-xl' : 'border-transparent hover:shadow-lg'}`}>
      <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-6 text-center">
        <h3 className="text-2xl font-bold text-brand-dark-text">{product.name}</h3>
        <p className="text-brand-secondary mt-2 h-16">{product.description}</p>
        <p className="text-3xl font-bold text-brand-primary my-4">{product.price} جم</p>
        <div className="flex items-center justify-center mt-4">
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button 
              onClick={() => onQuantityChange(Math.max(0, quantity - 1))}
              aria-label={`تقليل كمية ${product.name}`}
              className="text-brand-primary font-bold w-12 h-12 text-2xl rounded-r-lg hover:bg-gray-100 transition-colors"
            >
              -
            </button>
            <span className="text-2xl font-bold w-16 text-center text-brand-dark-text">{quantity}</span>
            <button 
              onClick={() => onQuantityChange(quantity + 1)}
              aria-label={`زيادة كمية ${product.name}`}
              className="text-brand-primary font-bold w-12 h-12 text-2xl rounded-l-lg hover:bg-gray-100 transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductsPage: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleQuantityChange = (product: Product, newQuantity: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (newQuantity <= 0) {
        return prevCart.filter(item => item.product.id !== product.id);
      }
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id ? { ...item, quantity: newQuantity } : item
        );
      }
      return [...prevCart, { product, quantity: newQuantity }];
    });
  };

  const { total, message } = useMemo(() => {
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const intro = "مرحباً، أود طلب المنتجات التالية:\n";
    const itemsText = cart
      .map(item => `- ${item.product.name} (الكمية: ${item.quantity}) - السعر: ${item.product.price * item.quantity} جم`)
      .join('\n');
    const totalText = `\nالإجمالي: ${total} جم`;
    const message = encodeURIComponent(intro + itemsText + totalText);
    return { total, message };
  }, [cart]);

  const getProductQuantity = (productId: number) => {
    return cart.find(item => item.product.id === productId)?.quantity || 0;
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-brand-primary">منتجاتنا</h1>
        <p className="text-lg text-brand-secondary mt-4">اختر منتجاتك المفضلة وأكمل طلبك عبر الواتساب</p>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-7 lg:col-span-8">
          <div className="grid sm:grid-cols-2 gap-8">
            {PRODUCTS_DATA.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={getProductQuantity(product.id)}
                onQuantityChange={(newQuantity) => handleQuantityChange(product, newQuantity)}
              />
            ))}
          </div>
        </div>

        <div className="md:col-span-5 lg:col-span-4">
          <div className="sticky top-28 bg-white p-6 rounded-lg shadow-xl border border-gray-200">
            <h2 className="text-2xl font-bold text-brand-primary border-b-2 border-brand-gold pb-2 mb-4">فاتورة الطلب</h2>
            {cart.length === 0 ? (
              <p className="text-brand-secondary text-center py-8">لم يتم إضافة منتجات بعد.</p>
            ) : (
              <>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-2 hide-scrollbar">
                {cart.map(item => (
                  <div key={item.product.id} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                    <div className="flex-grow">
                      <p className="font-bold text-brand-dark-text text-md">{item.product.name}</p>
                      <p className="text-sm text-brand-primary font-semibold">{item.product.price * item.quantity} جم</p>
                    </div>
                    <div className="flex items-center border border-gray-200 rounded-md">
                      <button 
                        onClick={() => handleQuantityChange(item.product, Math.max(0, item.quantity - 1))}
                        aria-label={`تقليل كمية ${item.product.name}`}
                        className="text-brand-primary font-bold w-8 h-8 text-xl flex items-center justify-center hover:bg-gray-100 transition-colors rounded-r-md"
                      >
                        -
                      </button>
                      <span className="font-bold w-10 text-center text-brand-dark-text text-lg">{item.quantity}</span>
                      <button 
                        onClick={() => handleQuantityChange(item.product, item.quantity + 1)}
                        aria-label={`زيادة كمية ${item.product.name}`}
                        className="text-brand-primary font-bold w-8 h-8 text-xl flex items-center justify-center hover:bg-gray-100 transition-colors rounded-l-md"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
                </div>
                <div className="border-t border-gray-200 pt-4 mt-4 flex justify-between items-center text-xl font-bold">
                  <p>الإجمالي:</p>
                  <p className="text-brand-gold">{total} جم</p>
                </div>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${message}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full bg-brand-whatsapp text-white font-bold py-3 px-6 rounded-lg text-lg flex items-center justify-center hover:bg-opacity-90 transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-2"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.586-1.459l-6.323 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.398 1.908 6.166l-.215 1.086 1.057.214z"/></svg>
                  أكمل الطلب عبر الواتساب
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;