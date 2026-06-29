// app/contact/actions.ts
'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { Resend } from 'resend';

export type ContactResult = { success?: boolean; error?: string };

export async function submitContactAction(
  _prev: ContactResult,
  formData: FormData
): Promise<ContactResult> {
  const name = String(formData.get('name') || '');
  const email = String(formData.get('email') || '');
  const phone = String(formData.get('phone') || '');
  const message = String(formData.get('message') || '');

  if (!name || !email || !message) {
    return { error: 'يرجى تعبئة جميع الحقول المطلوبة' };
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from('contacts').insert({ name, email, phone, message });

  if (error) {
    return { error: 'حدث خطأ، حاول مجدداً' };
  }

  try {
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: 'نموذج التواصل <contact@yourdomain.com>',
        to: process.env.ADMIN_NOTIFICATION_EMAIL || 'admin@yourdomain.com',
        subject: `رسالة تواصل جديدة من ${name}`,
        html: `<p><strong>الاسم:</strong> ${name}</p><p><strong>البريد:</strong> ${email}</p><p><strong>الهاتف:</strong> ${phone}</p><p><strong>الرسالة:</strong> ${message}</p>`,
      });
    }
  } catch (e) {
    console.error('Resend contact email error:', e);
  }

  return { success: true };
}
