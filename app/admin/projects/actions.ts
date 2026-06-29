// app/admin/projects/actions.ts
'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

function slugify(text: string) {
  return text.trim().toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
}

export async function createProjectAction(formData: FormData) {
  const supabase = createClient();
  const title = String(formData.get('title') || '');

  const { error } = await supabase.from('projects').insert({
    title,
    slug: slugify(title) + '-' + Date.now().toString(36),
    description: String(formData.get('description') || ''),
    location: String(formData.get('location') || ''),
    cover_image_url: String(formData.get('cover_image_url') || '') || null,
    is_published: true,
  });

  if (error) throw new Error(error.message);
  revalidatePath('/admin/projects');
}

export async function updateProjectAction(id: string, formData: FormData) {
  const supabase = createClient();
  const { error } = await supabase
    .from('projects')
    .update({
      title: String(formData.get('title') || ''),
      description: String(formData.get('description') || ''),
      location: String(formData.get('location') || ''),
      cover_image_url: String(formData.get('cover_image_url') || '') || null,
      is_published: formData.get('is_published') === 'on',
    })
    .eq('id', id);

  if (error) throw new Error(error.message);
  revalidatePath('/admin/projects');
}

export async function deleteProjectAction(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/projects');
}
