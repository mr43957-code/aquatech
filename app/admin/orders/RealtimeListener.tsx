// app/admin/orders/RealtimeListener.tsx
'use client';

import { useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

// يستمع لجدول orders عبر Supabase Realtime، ويشغّل صوت تنبيه ويُحدّث الصفحة
export default function RealtimeListener() {
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const supabase = createClient();

    const channel = supabase
      .channel('orders-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'orders' },
        () => {
          audioRef.current?.play().catch(() => {});
          router.refresh(); // إعادة جلب البيانات من السيرفر لتحديث الجدول والإحصائيات
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [router]);

  return (
    // ضع ملف صوت تنبيه في public/notification.mp3
    <audio ref={audioRef} src="/notification.mp3" preload="auto" />
  );
}
