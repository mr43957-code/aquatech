// app/admin/quotes/page.tsx
import { createClient } from '@/lib/supabase/server';
import { updateQuoteStatusAction } from './actions';

const statusLabels: Record<string, string> = {
  pending: 'قيد الانتظار',
  contacted: 'تم التواصل',
  closed: 'مغلق',
};

export default async function AdminQuotesPage() {
  const supabase = createClient();
  const { data: quotes } = await supabase
    .from('quotes')
    .select('*, services(title)')
    .order('created_at', { ascending: false });

  return (
    <div dir="rtl" className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-primary-800">طلبات عروض السعر</h1>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-primary-50 text-primary-800">
            <tr>
              <th className="p-3">الاسم</th>
              <th className="p-3">الهاتف</th>
              <th className="p-3">التفاصيل</th>
              <th className="p-3">الحالة</th>
              <th className="p-3">التاريخ</th>
            </tr>
          </thead>
          <tbody>
            {quotes?.map((q: any) => (
              <tr key={q.id} className="border-t">
                <td className="p-3">{q.name}</td>
                <td className="p-3">{q.phone}</td>
                <td className="p-3 max-w-xs truncate">{q.details}</td>
                <td className="p-3">
                  <form
                    action={async (formData) => {
                      'use server';
                      await updateQuoteStatusAction(q.id, String(formData.get('status')));
                    }}
                  >
                    <select
                      name="status"
                      defaultValue={q.status}
                      onChange={(e) => e.currentTarget.form?.requestSubmit()}
                      className="border rounded px-2 py-1 text-sm"
                    >
                      {Object.entries(statusLabels).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </form>
                </td>
                <td className="p-3 text-sm text-gray-500">
                  {new Date(q.created_at).toLocaleString('ar-EG')}
                </td>
              </tr>
            ))}
            {!quotes?.length && (
              <tr><td colSpan={5} className="p-4 text-center text-gray-500">لا توجد طلبات عروض سعر حتى الآن</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
