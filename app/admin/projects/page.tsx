// app/admin/projects/page.tsx
import { createClient } from '@/lib/supabase/server';
import { createProjectAction, deleteProjectAction } from './actions';
import ProjectRow from './ProjectRow';

export default async function AdminProjectsPage() {
  const supabase = createClient();
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div dir="rtl" className="p-6 space-y-8">
      <h1 className="text-2xl font-bold text-primary-800">إدارة المشاريع</h1>

      <form action={createProjectAction} className="bg-white rounded-xl shadow p-6 space-y-4 max-w-xl">
        <h2 className="font-semibold text-lg">إضافة مشروع جديد</h2>
        <input name="title" required placeholder="عنوان المشروع" className="w-full border rounded-lg px-3 py-2" />
        <textarea name="description" placeholder="الوصف" className="w-full border rounded-lg px-3 py-2" rows={3} />
        <input name="location" placeholder="الموقع / المنطقة" className="w-full border rounded-lg px-3 py-2" />
        <input name="cover_image_url" placeholder="رابط صورة الغلاف" className="w-full border rounded-lg px-3 py-2" />
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2 rounded-lg">إضافة</button>
      </form>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-primary-50 text-primary-800">
            <tr>
              <th className="p-3">العنوان</th>
              <th className="p-3">الموقع</th>
              <th className="p-3">الحالة</th>
              <th className="p-3">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {projects?.map((p) => (
              <ProjectRow key={p.id} project={p} onDelete={deleteProjectAction} />
            ))}
            {!projects?.length && (
              <tr><td colSpan={4} className="p-4 text-center text-gray-500">لا توجد مشاريع مضافة بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
