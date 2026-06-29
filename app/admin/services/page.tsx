// app/admin/services/page.tsx
import { createClient } from '@/lib/supabase/server';
import { createServiceAction, deleteServiceAction } from './actions';
import ServiceRow from './ServiceRow';

export default async function AdminServicesPage() {
  const supabase = createClient();
  const { data: services } = await supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true });

  return (
    <div dir="rtl" className="p-6 space-y-8">
      <h1 className="text-2xl font-bold text-primary-800">إدارة الخدمات</h1>

      {/* نموذج إضافة خدمة جديدة */}
      <form
        action={createServiceAction}
        className="bg-white rounded-xl shadow p-6 space-y-4 max-w-xl"
      >
        <h2 className="font-semibold text-lg">إضافة خدمة جديدة</h2>
        <div>
          <label className="block text-sm mb-1">عنوان الخدمة</label>
          <input
            name="title"
            required
            className="w-full border rounded-lg px-3 py-2"
            placeholder="مثال: إنشاء حمامات سباحة"
          />
        </div>
        <div>
          <label className="block text-sm mb-1">وصف مختصر</label>
          <textarea
            name="description"
            className="w-full border rounded-lg px-3 py-2"
            rows={2}
          />
        </div>
        <div>
          <label className="block text-sm mb-1">المحتوى التفصيلي</label>
          <textarea
            name="content"
            className="w-full border rounded-lg px-3 py-2"
            rows={4}
          />
        </div>
        <button
          type="submit"
          className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2 rounded-lg"
        >
          إضافة
        </button>
      </form>

      {/* جدول عرض الخدمات الحالية */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-primary-50 text-primary-800">
            <tr>
              <th className="p-3">العنوان</th>
              <th className="p-3">الحالة</th>
              <th className="p-3">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {services?.map((service) => (
              <ServiceRow
                key={service.id}
                service={service}
                onDelete={deleteServiceAction}
              />
            ))}
            {!services?.length && (
              <tr>
                <td colSpan={3} className="p-4 text-center text-gray-500">
                  لا توجد خدمات مضافة بعد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
