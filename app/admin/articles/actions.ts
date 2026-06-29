// app/admin/articles/actions.ts
'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

function slugify(text: string) {
  return text.trim().toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
}

export async function createArticleAction(formData: FormData) {
  const supabase = createClient();
  const title = String(formData.get('title') || '');
  const isPublished = formData.get('is_published') === 'on';

  const { error } = await supabase.from('articles').insert({
    title,
    slug: slugify(title) + '-' + Date.now().toString(36),
    excerpt: String(formData.get('excerpt') || ''),
    content: String(formData.get('content') || ''),
    cover_image_url: String(formData.get('cover_image_url') || '') || null,
    is_published: isPublished,
    published_at: isPublished ? new Date().toISOString() : null,
  });

  if (error) throw new Error(error.message);
  revalidatePath('/admin/articles');
}

export async function updateArticleAction(id: string, formData: FormData) {
  const supabase = createClient();
  const isPublished = formData.get('is_published') === 'on';

  const { error } = await supabase
    .from('articles')
    .update({
      title: String(formData.get('title') || ''),
      excerpt: String(formData.get('excerpt') || ''),
      content: String(formData.get('content') || ''),
      cover_image_url: String(formData.get('cover_image_url') || '') || null,
      is_published: isPublished,
      published_at: isPublished ? new Date().toISOString() : null,
    })
    .eq('id', id);

  if (error) throw new Error(error.message);
  revalidatePath('/admin/articles');
}

export async function deleteArticleAction(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from('articles').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/articles');
}
