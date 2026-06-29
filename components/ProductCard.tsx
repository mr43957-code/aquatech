// components/ProductCard.tsx
'use client';

import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  currency: string;
  image_url: string | null;
  stock_status: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col">
      <div className="relative w-full h-48 bg-gray-100">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            لا توجد صورة
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        {product.description && (
          <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-bold text-primary-700">
            {product.price} {product.currency}
          </span>
          <button
            onClick={handleAdd}
            disabled={product.stock_status === 'out_of_stock'}
            className="bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white text-sm px-3 py-1.5 rounded-lg transition"
          >
            {product.stock_status === 'out_of_stock'
              ? 'غير متوفر'
              : added
              ? 'تمت الإضافة ✓'
              : 'أضف للسلة'}
          </button>
        </div>
      </div>
    </div>
  );
}
