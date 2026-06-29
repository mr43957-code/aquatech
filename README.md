# موقع شركة المقاولات - حمامات سباحة وشبكات مياه (نسخة كاملة)

موقع متكامل مبني بـ Next.js 14 (App Router) + TypeScript + Tailwind CSS + Supabase
(PostgreSQL + Auth + Realtime + Storage)، مع لوحة تحكم كاملة ومتجر إلكتروني للطلب بدون دفع.

## 🚀 خطوات التشغيل

### 1) تثبيت المكتبات
```bash
npm install
```

### 2) إعداد Supabase
- أنشئ مشروعاً جديداً على https://supabase.com
- من **Project Settings > API** انسخ:
  - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
  - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `service_role key` → `SUPABASE_SERVICE_ROLE_KEY` (سري جداً، لا تكشفه في الواجهة أبداً)
- عدّل ملف `.env.local` بالقيم الحقيقية لمشروعك.

### 3) تطبيق قاعدة البيانات (Migrations)
من لوحة Supabase: **SQL Editor**، نفّذ بالترتيب:
1. `supabase/migrations/0001_initial_schema.sql`
2. `supabase/migrations/0002_rls_policies.sql`

أو عبر CLI:
```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

### 4) تفعيل Realtime
من لوحة Supabase: **Database > Replication** → فعّل Realtime لجدول `orders`
(لتفعيل الإشعار الفوري في لوحة التحكم عند وصول طلب جديد).

### 5) إنشاء Storage Bucket للصور
من **Storage** أنشئ Bucket واجعله Public، واستخدم روابط الصور المرفوعة
في حقول `image_url` / `cover_image_url` عند إضافة المنتجات/الخدمات/المشاريع/المقالات من لوحة التحكم.

### 6) إنشاء أول حساب أدمن
- من **Authentication > Users > Add User** (بريد إلكتروني وكلمة مرور).
- انسخ `UUID` الخاص بالمستخدم من جدول `auth.users`.
- أضف صفاً جديداً في جدول `admin_profiles` بنفس الـ `id`:

```sql
insert into public.admin_profiles (id, full_name, role)
values ('USER_UUID_HERE', 'اسم المسؤول', 'admin');
```

### 7) إعداد Resend (إرسال البريد الإلكتروني)
- أنشئ حساباً على https://resend.com واحصل على API Key.
- ضعه في `RESEND_API_KEY`، وحدّد `ADMIN_NOTIFICATION_EMAIL`.
- وثّق نطاقك في Resend وعدّل عنوان `from` في ملفات `actions.ts` بنطاقك الحقيقي.

### 8) التشغيل محلياً
```bash
npm run dev
```
الموقع: http://localhost:3000 | لوحة التحكم: http://localhost:3000/admin/login

### 9) النشر (Vercel)
اربط المستودع بـ Vercel، أضف كل متغيرات `.env.local` في Environment Variables، واربط دومينك الخاص.

### 10) (اختياري) صوت إشعار الطلبات
ضع ملف صوت قصير باسم `notification.mp3` داخل مجلد `public/`.

### 11) (اختياري) Tawk.to
أضف كود ودجت الدردشة داخل `app/layout.tsx` قبل `</body>` بعد الحصول على المعرفات من tawk.to.

---

## 📁 هيكل المشروع الكامل

```
app/
  layout.tsx, globals.css, sitemap.ts, robots.ts, page.tsx (الرئيسية)
  about/                                # من نحن
  services/  + services/[slug]/         # الخدمات وتفاصيلها
  products/  + products/[slug]/         # المتجر وتفاصيل المنتج
  projects/  + projects/[slug]/         # المشاريع وتفاصيلها
  blog/      + blog/[slug]/             # المدونة وتفاصيل المقال
  faq/                                  # الأسئلة الشائعة
  quote/                                 # طلب عرض سعر
  contact/                               # نموذج التواصل
  checkout/  + checkout/success/        # إتمام الطلب وتأكيده
  admin/
    layout.tsx                          # شريط تنقل جانبي مشترك
    login/                               # تسجيل الدخول
    dashboard/                           # الإحصائيات
    services/ products/ projects/ articles/   # CRUD كامل لكل قسم
    orders/                              # الطلبات + Realtime
    quotes/                              # طلبات عروض السعر
    contacts/                            # رسائل التواصل
components/
  Header.tsx, Footer.tsx, ProductCard.tsx, AddToCartButton.tsx
lib/supabase/
  client.ts, server.ts (يحتوي createAdminClient لعمليات service_role)
store/
  cartStore.ts                          # سلة التسوق (Zustand + persist)
supabase/migrations/
  0001_initial_schema.sql, 0002_rls_policies.sql
middleware.ts                            # حماية مسارات /admin
```

## ✅ المميزات المنفذة بالكامل
- موقع عرض كامل: رئيسية، من نحن، خدمات وتفاصيلها، مشاريع وتفاصيلها، مدونة وتفاصيلها، أسئلة شائعة، اتصل بنا.
- متجر إلكتروني كامل: عرض المنتجات، سلة تسوق، إتمام طلب بدون دفع، حفظ في قاعدة البيانات.
- إشعار Realtime فوري + صوت تنبيه في لوحة التحكم عند وصول طلب جديد.
- إرسال بريد إلكتروني للمسؤول عند كل طلب شراء / رسالة تواصل / طلب عرض سعر (Resend).
- لوحة تحكم كاملة: CRUD لكل من (الخدمات، المنتجات، المشاريع، المقالات)، عرض الطلبات وتحديث حالتها، عرض طلبات عروض السعر ورسائل التواصل، شريط تنقل جانبي موحّد.
- نظام مصادقة عبر Supabase Auth + Middleware لحماية كل صفحات `/admin`.
- سيو احترافي: Meta Tags ديناميكية لكل صفحة، Sitemap.xml و robots.txt ديناميكيين من قاعدة البيانات، JSON-LD (Organization, Service, Product, Article, FAQPage)، روابط slug صديقة للسيو، دعم كامل RTL.
- أمان: Row Level Security مفعّل على كل الجداول، فصل واضح بين عميل عام (anon) وعميل إداري (service_role) لا يُستخدم إلا داخل Server Actions.

## ⚠️ ملاحظات قبل الإطلاق الفعلي
- استبدل "اسم الشركة" والبيانات النصية التجريبية في `layout.tsx`, `Header.tsx`, `Footer.tsx`, `about/page.tsx` ببيانات شركتك الحقيقية.
- وثّق نطاقك في Resend لضمان عدم وصول الرسائل لمجلد Spam.
- راجع سياسات RLS وفعّل النسخ الاحتياطي التلقائي في Supabase قبل الإنتاج.
- يمكن إضافة بوابة دفع لاحقاً (مثل Paymob أو Fawry) بسهولة في `app/checkout/actions.ts` عند الحاجة.
