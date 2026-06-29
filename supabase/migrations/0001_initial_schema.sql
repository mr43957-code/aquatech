-- ============================================================
-- Migration: 0001_initial_schema.sql
-- وصف: إنشاء الجداول الأساسية للمشروع
-- ============================================================

-- تفعيل الإضافات اللازمة
create extension if not exists "uuid-ossp";

-- ------------------------------------------------------------
-- 1) جدول المستخدمين (Admins)
-- ملاحظة: Supabase Auth يدير جدول auth.users تلقائياً.
-- هذا الجدول إضافي لتخزين بيانات الملف الشخصي للمشرفين فقط.
-- ------------------------------------------------------------
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'admin' check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 2) جدول الخدمات (Services)
-- ------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique, -- رابط صديق للسيو مثل pool-construction
  description text,
  content text, -- محتوى تفصيلي HTML/Markdown
  icon text, -- اسم أيقونة أو رابط صورة
  cover_image_url text,
  meta_title text,
  meta_description text,
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 3) جدول المنتجات (Products) - للمتجر
-- ------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  description text,
  price numeric(12,2) not null default 0,
  currency text not null default 'EGP',
  category text, -- مضخات / فلاتر / مواد كيميائية ...
  stock_status text not null default 'in_stock' check (stock_status in ('in_stock','out_of_stock')),
  image_url text,
  gallery jsonb default '[]'::jsonb, -- مصفوفة روابط صور إضافية
  meta_title text,
  meta_description text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 4) جدول المشاريع (Projects / Portfolio)
-- ------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  description text,
  location text,
  cover_image_url text,
  gallery jsonb default '[]'::jsonb,
  service_id uuid references public.services(id) on delete set null,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 5) جدول المقالات (Articles / Blog)
-- ------------------------------------------------------------
create table if not exists public.articles (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,
  cover_image_url text,
  author_id uuid references public.admin_profiles(id) on delete set null,
  meta_title text,
  meta_description text,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 6) جدول الطلبات (Orders) - من المتجر
-- ------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default uuid_generate_v4(),
  customer_name text not null,
  customer_phone text not null,
  customer_address text not null,
  notes text,
  status text not null default 'new' check (status in ('new','processing','completed','cancelled')),
  total_amount numeric(12,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 7) جدول عناصر الطلب (Order Items) - علاقة many-to-many بين orders و products
-- ------------------------------------------------------------
create table if not exists public.order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name_snapshot text not null, -- اسم المنتج وقت الطلب (في حال تغيّر لاحقاً)
  unit_price numeric(12,2) not null,
  quantity int not null check (quantity > 0),
  subtotal numeric(12,2) not null
);

-- ------------------------------------------------------------
-- 8) جدول رسائل التواصل (Contacts)
-- ------------------------------------------------------------
create table if not exists public.contacts (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 9) جدول طلبات عروض السعر (Quotes)
-- ------------------------------------------------------------
create table if not exists public.quotes (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phone text not null,
  email text,
  service_id uuid references public.services(id) on delete set null,
  details text,
  status text not null default 'pending' check (status in ('pending','contacted','closed')),
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- فهارس لتحسين الأداء (Indexes)
-- ------------------------------------------------------------
create index if not exists idx_services_slug on public.services(slug);
create index if not exists idx_products_slug on public.products(slug);
create index if not exists idx_projects_slug on public.projects(slug);
create index if not exists idx_articles_slug on public.articles(slug);
create index if not exists idx_orders_status on public.orders(status);
create index if not exists idx_order_items_order_id on public.order_items(order_id);

-- ------------------------------------------------------------
-- شرح العلاقات بين الجداول (Relationships)
-- ------------------------------------------------------------
-- admin_profiles.id  -> auth.users.id          (1:1 ملف شخصي لكل مستخدم في نظام المصادقة)
-- projects.service_id -> services.id           (كل مشروع مرتبط بخدمة واحدة، اختياري)
-- articles.author_id -> admin_profiles.id      (كل مقال له كاتب واحد، اختياري)
-- order_items.order_id -> orders.id            (كل عنصر طلب ينتمي لطلب واحد - cascade delete)
-- order_items.product_id -> products.id        (كل عنصر طلب يشير لمنتج، قد يصبح null إن حُذف المنتج)
-- quotes.service_id -> services.id             (طلب عرض السعر يرتبط بخدمة معينة، اختياري)
