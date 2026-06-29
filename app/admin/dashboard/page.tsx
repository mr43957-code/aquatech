// app/admin/dashboard/page.tsx
import { createClient } from '@/lib/supabase/server';
import { logoutAction } from '../login/actions';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  const supabase = createClient();

  // جلب الإحصائيات بالتوازي لتحسين الأداء
  const [
    { count: servicesCount },
    { count: productsCount },
    { count: ordersCount },
    { count: projectsCount },
    { count: newOrdersCount },
  ] = await Promise.all([
    supabase.from('services').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'new'),
  ]);

  const stats = [
    { label: 'الخدمات', value: servicesCount ?? 0, href: '/admin/services' },
    { label: 'المنتجات', value: productsCount ?? 0, href: '/admin/products' },
    { label: 'إجمالي الطلبات', value: ordersCount ?? 0, href: '/admin/orders' },
    { label: 'المشاريع', value: projectsCount ?? 0, href: '/admin/projects' },
  ];

  return (
    <div dir="rtl" className="p-6 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary-800">لوحة التحكم</h1>
        <form action={logoutAction}>
          <button className="text-sm text-red-600 hover:underline">تسجيل الخروج</button>
        </form>
      </div>

      {!!newOrdersCount && newOrdersCount > 0 && (
        <div className="bg-amber-100 border border-amber-300 text-amber-800 px-4 py-3 rounded-lg">
          🔔 لديك {newOrdersCount} طلب جديد لم تتم معالجته.{' '}
          <Link href="/admin/orders" className="underline font-semibold">
            عرض الطلبات
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="bg-white rounded-xl shadow p-6 hover:shadow-md transition"
          >
            <p className="text-gray-500 text-sm">{s.label}</p>
            <p className="text-3xl font-bold text-primary-700 mt-2">{s.value}</p>
          </Link>
        ))}
      </div>

      <nav className="flex flex-wrap gap-3">
        <Link href="/admin/services" className="bg-primary-600 text-white px-4 py-2 rounded-lg">إدارة الخدمات</Link>
        <Link href="/admin/products" className="bg-primary-600 text-white px-4 py-2 rounded-lg">إدارة المنتجات</Link>
        <Link href="/admin/orders" className="bg-primary-600 text-white px-4 py-2 rounded-lg">الطلبات الواردة</Link>
      </nav>
    </div>
  );
}
