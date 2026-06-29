// app/admin/contacts/actions.ts
'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function markContactReadAction(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from('contacts').update({ is_read: true }).eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/contacts');
}
