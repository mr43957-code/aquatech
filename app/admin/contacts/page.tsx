// app/admin/contacts/page.tsx
import { createClient } from '@/lib/supabase/server';
import { markContactReadAction } from './actions';

export default async function AdminContactsPage() {
  const supabase = createClient();
  const { data: contacts } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div dir="rtl" className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-primary-800">رسائل التواصل</h1>

      <div className="space-y-4">
        {contacts?.map((c) => (
          <div
            key={c.id}
            className={`bg-white rounded-xl shadow p-4 ${c.is_read ? '' : 'border-r-4 border-primary-500'}`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{c.name}</p>
                <p className="text-sm text-gray-500">{c.email} — {c.phone}</p>
              </div>
              {!c.is_read && (
                <form action={() => markContactReadAction(c.id)}>
                  <button className="text-xs text-primary-600 hover:underline">
                    تحديد كمقروءة
                  </button>
                </form>
              )}
            </div>
            <p className="text-gray-700 mt-2">{c.message}</p>
            <p className="text-xs text-gray-400 mt-2">
              {new Date(c.created_at).toLocaleString('ar-EG')}
            </p>
          </div>
        ))}
        {!contacts?.length && (
          <p className="text-gray-500 text-center py-6">لا توجد رسائل تواصل حتى الآن</p>
        )}
      </div>
    </div>
  );
}
