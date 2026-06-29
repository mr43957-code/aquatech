// app/admin/services/actions.ts
'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

// دالة مساعدة لتحويل العنوان إلى slug صديق للسيو
function slugify(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
}

export async function createServiceAction(formData: FormData) {
  const supabase = createClient();

  const title = String(formData.get('title') || '');
  const description = String(formData.get('description') || '');
  const content = String(formData.get('content') || '');

  const { error } = await supabase.from('services').insert({
    title,
    slug: slugify(title) + '-' + Date.now().toString(36), // ضمان تفرد الـ slug
    description,
    content,
    is_published: true,
  });

  if (error) throw new Error(error.message);

  revalidatePath('/admin/services');
}

export async function updateServiceAction(id: string, formData: FormData) {
  const supabase = createClient();

  const { error } = await supabase
    .from('services')
    .update({
      title: String(formData.get('title') || ''),
      description: String(formData.get('description') || ''),
      content: String(formData.get('content') || ''),
      is_published: formData.get('is_published') === 'on',
      updated_at: new Date().toISOString(),
    })
    .eq('id', id);

  if (error) throw new Error(error.message);

  revalidatePath('/admin/services');
}

export async function deleteServiceAction(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from('services').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/services');
}
