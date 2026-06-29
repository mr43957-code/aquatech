// app/admin/products/page.tsx
import { createClient } from '@/lib/supabase/server';
import { createProductAction, deleteProductAction } from './actions';
import ProductRow from './ProductRow';

export default async function AdminProductsPage() {
  const supabase = createClient();
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div dir="rtl" className="p-6 space-y-8">
      <h1 className="text-2xl font-bold text-primary-800">إدارة المنتجات</h1>

      <form action={createProductAction} className="bg-white rounded-xl shadow p-6 space-y-4 max-w-xl">
        <h2 className="font-semibold text-lg">إضافة منتج جديد</h2>
        <input name="name" required placeholder="اسم المنتج" className="w-full border rounded-lg px-3 py-2" />
        <textarea name="description" placeholder="الوصف" className="w-full border rounded-lg px-3 py-2" rows={2} />
        <div className="flex gap-2">
          <input name="price" type="number" step="0.01" required placeholder="السعر" className="flex-1 border rounded-lg px-3 py-2" />
          <input name="currency" defaultValue="EGP" className="w-24 border rounded-lg px-3 py-2" />
        </div>
        <input name="category" placeholder="التصنيف (مضخات، فلاتر، كيماويات...)" className="w-full border rounded-lg px-3 py-2" />
        <input name="image_url" placeholder="رابط الصورة (من Supabase Storage)" className="w-full border rounded-lg px-3 py-2" />
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2 rounded-lg">إضافة</button>
      </form>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-primary-50 text-primary-800">
            <tr>
              <th className="p-3">المنتج</th>
              <th className="p-3">السعر</th>
              <th className="p-3">الحالة</th>
              <th className="p-3">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((p) => (
              <ProductRow key={p.id} product={p} onDelete={deleteProductAction} />
            ))}
            {!products?.length && (
              <tr><td colSpan={4} className="p-4 text-center text-gray-500">لا توجد منتجات مضافة بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
