// app/admin/projects/ProjectRow.tsx
'use client';

import { useState } from 'react';
import { updateProjectAction } from './actions';

type Project = {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  cover_image_url: string | null;
  is_published: boolean;
};

export default function ProjectRow({
  project,
  onDelete,
}: {
  project: Project;
  onDelete: (id: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <tr className="border-t">
        <td className="p-3" colSpan={4}>
          <form
            action={async (formData) => {
              await updateProjectAction(project.id, formData);
              setEditing(false);
            }}
            className="space-y-2"
          >
            <input name="title" defaultValue={project.title} className="w-full border rounded px-2 py-1" />
            <textarea name="description" defaultValue={project.description || ''} className="w-full border rounded px-2 py-1" />
            <input name="location" defaultValue={project.location || ''} className="w-full border rounded px-2 py-1" />
            <input name="cover_image_url" defaultValue={project.cover_image_url || ''} className="w-full border rounded px-2 py-1" />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="is_published" defaultChecked={project.is_published} />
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
      <td className="p-3">{project.title}</td>
      <td className="p-3">{project.location}</td>
      <td className="p-3">
        <span className={`text-xs px-2 py-1 rounded-full ${project.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
          {project.is_published ? 'منشور' : 'مخفي'}
        </span>
      </td>
      <td className="p-3 flex gap-3">
        <button onClick={() => setEditing(true)} className="text-primary-600 hover:underline">تعديل</button>
        <form action={() => onDelete(project.id)}>
          <button className="text-red-600 hover:underline">حذف</button>
        </form>
      </td>
    </tr>
  );
}
