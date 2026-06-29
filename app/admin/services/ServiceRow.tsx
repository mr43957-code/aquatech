// app/admin/services/ServiceRow.tsx
'use client';

import { useState } from 'react';
import { updateServiceAction } from './actions';

type Service = {
  id: string;
  title: string;
  description: string | null;
  content: string | null;
  is_published: boolean;
};

export default function ServiceRow({
  service,
  onDelete,
}: {
  service: Service;
  onDelete: (id: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <tr className="border-t">
        <td className="p-3" colSpan={3}>
          <form
            action={async (formData) => {
              await updateServiceAction(service.id, formData);
              setEditing(false);
            }}
            className="space-y-2"
          >
            <input
              name="title"
              defaultValue={service.title}
              className="w-full border rounded px-2 py-1"
            />
            <textarea
              name="description"
              defaultValue={service.description || ''}
              className="w-full border rounded px-2 py-1"
            />
            <textarea
              name="content"
              defaultValue={service.content || ''}
              className="w-full border rounded px-2 py-1"
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="is_published"
                defaultChecked={service.is_published}
              />
              منشورة على الموقع
            </label>
            <div className="flex gap-2">
              <button className="bg-primary-600 text-white px-3 py-1 rounded">
                حفظ
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="bg-gray-200 px-3 py-1 rounded"
              >
                إلغاء
              </button>
            </div>
          </form>
        </td>
      </tr>
    );
  }

  return (
    <tr className="border-t">
      <td className="p-3">{service.title}</td>
      <td className="p-3">
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            service.is_published
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          {service.is_published ? 'منشورة' : 'مخفية'}
        </span>
      </td>
      <td className="p-3 flex gap-3">
        <button onClick={() => setEditing(true)} className="text-primary-600 hover:underline">
          تعديل
        </button>
        <form action={() => onDelete(service.id)}>
          <button className="text-red-600 hover:underline">حذف</button>
        </form>
      </td>
    </tr>
  );
}
