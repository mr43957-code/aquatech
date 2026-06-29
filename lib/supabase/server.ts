// lib/supabase/server.ts
// عميل Supabase يُستخدم في Server Components و Server Actions
// Server-side Supabase client - reads/writes auth cookies via next/headers

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value, ...options });
          } catch {
            // يحدث هذا الخطأ عند الاستدعاء من Server Component (متوقع وآمن تجاهله)
            // Expected when called from a Server Component - safe to ignore
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value: '', ...options });
          } catch {
            // نفس الملاحظة أعلاه
          }
        },
      },
    }
  );
}

// عميل يستخدم مفتاح service_role - يتجاوز RLS بالكامل
// يُستخدم فقط داخل Server Actions الموثوقة (مثل حفظ الطلبات، إرسال الإشعارات)
// تحذير: لا تستورد هذا الملف أبداً في أي مكون يعمل على المتصفح (Client Component)
import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
