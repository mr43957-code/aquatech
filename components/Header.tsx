// components/Header.tsx
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import { Menu, X, ShoppingCart } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'الرئيسية' },
  { href: '/about', label: 'من نحن' },
  { href: '/services', label: 'الخدمات' },
  { href: '/products', label: 'المتجر' },
  { href: '/projects', label: 'المشاريع' },
  { href: '/blog', label: 'المدونة' },
  { href: '/faq', label: 'الأسئلة الشائعة' },
  { href: '/contact', label: 'اتصل بنا' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());

  return (
    <header dir="rtl" className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="font-bold text-primary-700 text-lg">
          اسم الشركة
        </Link>

        <nav className="hidden lg:flex gap-6 items-center">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-gray-700 hover:text-primary-600 text-sm">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/checkout" className="relative">
            <ShoppingCart className="w-6 h-6 text-primary-700" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          <button className="lg:hidden" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden flex flex-col gap-3 px-4 pb-4">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-gray-700">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
