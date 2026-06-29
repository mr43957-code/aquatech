// app/admin/orders/page.tsx
import { createClient } from '@/lib/supabase/server';
import RealtimeListener from './RealtimeListener';
import { updateOrderStatusAction } from './actions';

const statusLabels: Record<string, string> = {
  new: 'جديد',
  processing: 'قيد المعالجة',
  completed: 'مكتمل',
  cancelled: 'ملغي',
};

export default async function AdminOrdersPage() {
  const supabase = createClient();
  const { data: orders } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div dir="rtl" className="p-6 space-y-6">
      <RealtimeListener />
      <h1 className="text-2xl font-bold text-primary-800">الطلبات الواردة</h1>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-primary-50 text-primary-800">
            <tr>
              <th className="p-3">العميل</th>
              <th className="p-3">الهاتف</th>
              <th className="p-3">الإجمالي</th>
              <th className="p-3">الحالة</th>
              <th className="p-3">التاريخ</th>
            </tr>
          </thead>
          <tbody>
            {orders?.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-3">{order.customer_name}</td>
                <td className="p-3">{order.customer_phone}</td>
                <td className="p-3">{order.total_amount} جنيه</td>
                <td className="p-3">
                  <form
                    action={async (formData) => {
                      'use server';
                      await updateOrderStatusAction(order.id, String(formData.get('status')));
                    }}
                  >
                    <select
                      name="status"
                      defaultValue={order.status}
                      onChange={(e) => e.currentTarget.form?.requestSubmit()}
                      className="border rounded px-2 py-1 text-sm"
                    >
                      {Object.entries(statusLabels).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </form>
                </td>
                <td className="p-3 text-sm text-gray-500">
                  {new Date(order.created_at).toLocaleString('ar-EG')}
                </td>
              </tr>
            ))}
            {!orders?.length && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  لا توجد طلبات حتى الآن
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
