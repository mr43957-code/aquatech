// app/admin/layout.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/admin/dashboard', label: 'الإحصائيات' },
  { href: '/admin/services', label: 'الخدمات' },
  { href: '/admin/products', label: 'المنتجات' },
  { href: '/admin/projects', label: 'المشاريع' },
  { href: '/admin/articles', label: 'المدونة' },
  { href: '/admin/orders', label: 'الطلبات' },
  { href: '/admin/quotes', label: 'طلبات عروض السعر' },
  { href: '/admin/contacts', label: 'رسائل التواصل' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';

  if (isLoginPage) {
    // صفحة تسجيل الدخول بدون شريط جانبي
    return <>{children}</>;
  }

  return (
    <div dir="rtl" className="min-h-screen flex bg-gray-50">
      <aside className="w-56 bg-primary-900 text-primary-100 p-4 hidden md:block">
        <h2 className="text-white font-bold mb-6 text-lg">لوحة التحكم</h2>
        <nav className="flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-3 py-2 rounded-lg hover:bg-primary-800 text-sm"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}
