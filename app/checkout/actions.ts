// app/checkout/actions.ts
'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { Resend } from 'resend';

type CartItemInput = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

export type CheckoutResult = { success: boolean; error?: string; orderId?: string };

export async function submitOrderAction(
  customer: { name: string; phone: string; address: string; notes?: string },
  items: CartItemInput[]
): Promise<CheckoutResult> {
  if (!items.length) {
    return { success: false, error: 'السلة فارغة' };
  }
  if (!customer.name || !customer.phone || !customer.address) {
    return { success: false, error: 'يرجى تعبئة جميع الحقول المطلوبة' };
  }

  // نستخدم Admin Client (service_role) لأن هذا الإجراء يجب أن يتجاوز RLS
  // ويُسمح به فقط لأنه يعمل داخل الخادم Server Action، لا يُستدعى مباشرة من المتصفح
  const supabase = createAdminClient();

  const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  // 1) إنشاء الطلب
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      customer_name: customer.name,
      customer_phone: customer.phone,
      customer_address: customer.address,
      notes: customer.notes || null,
      status: 'new',
      total_amount: totalAmount,
    })
    .select()
    .single();

  if (orderError || !order) {
    return { success: false, error: 'حدث خطأ أثناء حفظ الطلب، حاول مجدداً' };
  }

  // 2) إنشاء عناصر الطلب
  const orderItemsPayload = items.map((i) => ({
    order_id: order.id,
    product_id: i.productId,
    product_name_snapshot: i.name,
    unit_price: i.price,
    quantity: i.quantity,
    subtotal: i.price * i.quantity,
  }));

  const { error: itemsError } = await supabase.from('order_items').insert(orderItemsPayload);

  if (itemsError) {
    return { success: false, error: 'حدث خطأ أثناء حفظ عناصر الطلب' };
  }

  // 3) إرسال إشعار فوري (Realtime) إلى لوحة الإدارة
  // ملاحظة: ببساطة إدخال صف جديد في جدول orders يكفي لتفعيل اشتراك Realtime
  // في لوحة التحكم (انظر admin/orders/RealtimeListener.tsx) — لا حاجة لخطوة إضافية هنا.

  // 4) إرسال بريد إلكتروني للمسؤول عبر Resend
  try {
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const itemsHtml = items
        .map((i) => `<li>${i.name} × ${i.quantity} — ${i.price * i.quantity} جنيه</li>`)
        .join('');

      await resend.emails.send({
        from: 'طلبات الموقع <orders@yourdomain.com>',
        to: process.env.ADMIN_NOTIFICATION_EMAIL || 'admin@yourdomain.com',
        subject: `طلب جديد من ${customer.name}`,
        html: `
          <h2>طلب جديد رقم ${order.id}</h2>
          <p><strong>الاسم:</strong> ${customer.name}</p>
          <p><strong>الهاتف:</strong> ${customer.phone}</p>
          <p><strong>العنوان:</strong> ${customer.address}</p>
          <p><strong>ملاحظات:</strong> ${customer.notes || '-'}</p>
          <h3>المنتجات:</h3>
          <ul>${itemsHtml}</ul>
          <p><strong>الإجمالي:</strong> ${totalAmount} جنيه</p>
        `,
      });
    }
  } catch (e) {
    // لا نفشل الطلب بسبب فشل إرسال البريد، فقط نسجل الخطأ
    console.error('Resend email error:', e);
  }

  return { success: true, orderId: order.id };
}
