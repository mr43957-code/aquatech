// app/admin/quotes/actions.ts
'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function updateQuoteStatusAction(id: string, status: string) {
  const supabase = createClient();
  const { error } = await supabase.from('quotes').update({ status }).eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/quotes');
}
