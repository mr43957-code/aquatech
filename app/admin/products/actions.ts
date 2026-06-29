// app/admin/products/actions.ts
'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

function slugify(text: string) {
  return text.trim().toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
}

export async function createProductAction(formData: FormData) {
  const supabase = createClient();
  const name = String(formData.get('name') || '');

  const { error } = await supabase.from('products').insert({
    name,
    slug: slugify(name) + '-' + Date.now().toString(36),
    description: String(formData.get('description') || ''),
    price: Number(formData.get('price') || 0),
    currency: String(formData.get('currency') || 'EGP'),
    category: String(formData.get('category') || ''),
    image_url: String(formData.get('image_url') || '') || null,
    is_published: true,
  });

  if (error) throw new Error(error.message);
  revalidatePath('/admin/products');
}

export async function updateProductAction(id: string, formData: FormData) {
  const supabase = createClient();
  const { error } = await supabase
    .from('products')
    .update({
      name: String(formData.get('name') || ''),
      description: String(formData.get('description') || ''),
      price: Number(formData.get('price') || 0),
      currency: String(formData.get('currency') || 'EGP'),
      category: String(formData.get('category') || ''),
      image_url: String(formData.get('image_url') || '') || null,
      stock_status: String(formData.get('stock_status') || 'in_stock'),
      is_published: formData.get('is_published') === 'on',
      updated_at: new Date().toISOString(),
    })
    .eq('id', id);

  if (error) throw new Error(error.message);
  revalidatePath('/admin/products');
}

export async function deleteProductAction(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/products');
}
