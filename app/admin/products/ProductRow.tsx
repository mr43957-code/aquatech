// app/admin/products/ProductRow.tsx
'use client';

import { useState } from 'react';
import { updateProductAction } from './actions';

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  currency: string;
  category: string | null;
  image_url: string | null;
  stock_status: string;
  is_published: boolean;
};

export default function ProductRow({
  product,
  onDelete,
}: {
  product: Product;
  onDelete: (id: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <tr className="border-t">
        <td className="p-3" colSpan={4}>
          <form
            action={async (formData) => {
              await updateProductAction(product.id, formData);
              setEditing(false);
            }}
            className="space-y-2"
          >
            <input name="name" defaultValue={product.name} className="w-full border rounded px-2 py-1" />
            <textarea name="description" defaultValue={product.description || ''} className="w-full border rounded px-2 py-1" />
            <div className="flex gap-2">
              <input name="price" type="number" step="0.01" defaultValue={product.price} className="flex-1 border rounded px-2 py-1" />
              <input name="currency" defaultValue={product.currency} className="w-20 border rounded px-2 py-1" />
            </div>
            <input name="category" defaultValue={product.category || ''} className="w-full border rounded px-2 py-1" />
            <input name="image_url" defaultValue={product.image_url || ''} className="w-full border rounded px-2 py-1" />
            <select name="stock_status" defaultValue={product.stock_status} className="border rounded px-2 py-1">
              <option value="in_stock">متوفر</option>
              <option value="out_of_stock">غير متوفر</option>
            </select>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="is_published" defaultChecked={product.is_published} />
              منشور على الموقع
            </label>
            <div className="flex gap-2">
              <button className="bg-primary-600 text-white px-3 py-1 rounded">حفظ</button>
              <button type="button" onClick={() => setEditing(false)} className="bg-gray-200 px-3 py-1 rounded">إلغاء</button>
            </div>
          </form>
        </td>
      </tr>
    );
  }

  return (
    <tr className="border-t">
      <td className="p-3">{product.name}</td>
      <td className="p-3">{product.price} {product.currency}</td>
      <td className="p-3">
        <span className={`text-xs px-2 py-1 rounded-full ${product.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
          {product.is_published ? 'منشور' : 'مخفي'}
        </span>
      </td>
      <td className="p-3 flex gap-3">
        <button onClick={() => setEditing(true)} className="text-primary-600 hover:underline">تعديل</button>
        <form action={() => onDelete(product.id)}>
          <button className="text-red-600 hover:underline">حذف</button>
        </form>
      </td>
    </tr>
  );
}
