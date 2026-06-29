// app/admin/articles/ArticleRow.tsx
'use client';

import { useState } from 'react';
import { updateArticleAction } from './actions';

type Article = {
  id: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  is_published: boolean;
};

export default function ArticleRow({
  article,
  onDelete,
}: {
  article: Article;
  onDelete: (id: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <tr className="border-t">
        <td className="p-3" colSpan={3}>
          <form
            action={async (formData) => {
              await updateArticleAction(article.id, formData);
              setEditing(false);
            }}
            className="space-y-2"
          >
            <input name="title" defaultValue={article.title} className="w-full border rounded px-2 py-1" />
            <textarea name="excerpt" defaultValue={article.excerpt || ''} className="w-full border rounded px-2 py-1" />
            <textarea name="content" defaultValue={article.content} rows={5} className="w-full border rounded px-2 py-1" />
            <input name="cover_image_url" defaultValue={article.cover_image_url || ''} className="w-full border rounded px-2 py-1" />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="is_published" defaultChecked={article.is_published} />
              منشور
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
      <td className="p-3">{article.title}</td>
      <td className="p-3">
        <span className={`text-xs px-2 py-1 rounded-full ${article.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
          {article.is_published ? 'منشور' : 'مسودة'}
        </span>
      </td>
      <td className="p-3 flex gap-3">
        <button onClick={() => setEditing(true)} className="text-primary-600 hover:underline">تعديل</button>
        <form action={() => onDelete(article.id)}>
          <button className="text-red-600 hover:underline">حذف</button>
        </form>
      </td>
    </tr>
  );
}
