-- ============================================================
-- Migration: 0002_rls_policies.sql
-- وصف: تفعيل Row Level Security وكتابة السياسات
-- ============================================================

-- تفعيل RLS على كل الجداول
alter table public.admin_profiles enable row level security;
alter table public.services enable row level security;
alter table public.products enable row level security;
alter table public.projects enable row level security;
alter table public.articles enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.contacts enable row level security;
alter table public.quotes enable row level security;

-- دالة مساعدة: التحقق هل المستخدم الحالي أدمن
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_profiles where id = auth.uid()
  );
$$;

-- ------------------------------------------------------------
-- admin_profiles: فقط الأدمن نفسه يقرأ ملفه، ولا أحد يعدله من الواجهة
-- ------------------------------------------------------------
create policy "admin can read own profile"
  on public.admin_profiles for select
  using (auth.uid() = id);

-- ------------------------------------------------------------
-- services: القراءة العامة للمنشور فقط، الكتابة للأدمن فقط
-- ------------------------------------------------------------
create policy "public can read published services"
  on public.services for select
  using (is_published = true or public.is_admin());

create policy "admin can insert services"
  on public.services for insert
  with check (public.is_admin());

create policy "admin can update services"
  on public.services for update
  using (public.is_admin());

create policy "admin can delete services"
  on public.services for delete
  using (public.is_admin());

-- ------------------------------------------------------------
-- products: نفس منطق services
-- ------------------------------------------------------------
create policy "public can read published products"
  on public.products for select
  using (is_published = true or public.is_admin());

create policy "admin can insert products"
  on public.products for insert
  with check (public.is_admin());

create policy "admin can update products"
  on public.products for update
  using (public.is_admin());

create policy "admin can delete products"
  on public.products for delete
  using (public.is_admin());

-- ------------------------------------------------------------
-- projects
-- ------------------------------------------------------------
create policy "public can read published projects"
  on public.projects for select
  using (is_published = true or public.is_admin());

create policy "admin can manage projects insert"
  on public.projects for insert with check (public.is_admin());
create policy "admin can manage projects update"
  on public.projects for update using (public.is_admin());
create policy "admin can manage projects delete"
  on public.projects for delete using (public.is_admin());

-- ------------------------------------------------------------
-- articles
-- ------------------------------------------------------------
create policy "public can read published articles"
  on public.articles for select
  using (is_published = true or public.is_admin());

create policy "admin can manage articles insert"
  on public.articles for insert with check (public.is_admin());
create policy "admin can manage articles update"
  on public.articles for update using (public.is_admin());
create policy "admin can manage articles delete"
  on public.articles for delete using (public.is_admin());

-- ------------------------------------------------------------
-- orders: لا قراءة عامة على الإطلاق، فقط الأدمن
-- الإدخال يتم عبر Server Action بصلاحية service_role (يتجاوز RLS تلقائياً)
-- ------------------------------------------------------------
create policy "admin can read orders"
  on public.orders for select
  using (public.is_admin());

create policy "admin can update orders"
  on public.orders for update
  using (public.is_admin());

-- ------------------------------------------------------------
-- order_items: فقط الأدمن
-- ------------------------------------------------------------
create policy "admin can read order_items"
  on public.order_items for select
  using (public.is_admin());

-- ------------------------------------------------------------
-- contacts: فقط الأدمن يقرأ، أي زائر يمكنه الإدخال (رسالة تواصل)
-- ------------------------------------------------------------
create policy "anyone can insert contact message"
  on public.contacts for insert
  with check (true);

create policy "admin can read contacts"
  on public.contacts for select
  using (public.is_admin());

create policy "admin can update contacts"
  on public.contacts for update
  using (public.is_admin());

-- ------------------------------------------------------------
-- quotes: نفس منطق contacts
-- ------------------------------------------------------------
create policy "anyone can insert quote request"
  on public.quotes for insert
  with check (true);

create policy "admin can read quotes"
  on public.quotes for select
  using (public.is_admin());

create policy "admin can update quotes"
  on public.quotes for update
  using (public.is_admin());

-- ملاحظة أمان مهمة:
-- عمليات إدخال orders / order_items يجب أن تتم فقط من Server Action
-- باستخدام SUPABASE_SERVICE_ROLE_KEY (في الخادم فقط، لا تُكشف للمتصفح)
-- وهذا يتجاوز RLS بأمان لأن التحقق من البيانات يتم في الخادم نفسه.
