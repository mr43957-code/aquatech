// app/admin/articles/page.tsx
import { createClient } from '@/lib/supabase/server';
import { createArticleAction, deleteArticleAction } from './actions';
import ArticleRow from './ArticleRow';

export default async function AdminArticlesPage() {
  const supabase = createClient();
  const { data: articles } = await supabase
    .from('articles')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div dir="rtl" className="p-6 space-y-8">
      <h1 className="text-2xl font-bold text-primary-800">إدارة المقالات</h1>

      <form action={createArticleAction} className="bg-white rounded-xl shadow p-6 space-y-4 max-w-xl">
        <h2 className="font-semibold text-lg">إضافة مقال جديد</h2>
        <input name="title" required placeholder="عنوان المقال" className="w-full border rounded-lg px-3 py-2" />
        <textarea name="excerpt" placeholder="مقتطف قصير" className="w-full border rounded-lg px-3 py-2" rows={2} />
        <textarea name="content" required placeholder="محتوى المقال الكامل" className="w-full border rounded-lg px-3 py-2" rows={6} />
        <input name="cover_image_url" placeholder="رابط صورة الغلاف" className="w-full border rounded-lg px-3 py-2" />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="is_published" />
          نشر المقال فوراً
        </label>
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2 rounded-lg">إضافة</button>
      </form>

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
            {articles?.map((a) => (
              <ArticleRow key={a.id} article={a} onDelete={deleteArticleAction} />
            ))}
            {!articles?.length && (
              <tr><td colSpan={3} className="p-4 text-center text-gray-500">لا توجد مقالات مضافة بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
