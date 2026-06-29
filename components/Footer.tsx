// components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer dir="rtl" className="bg-primary-900 text-primary-100 py-10 px-4 mt-auto">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold mb-3">اسم الشركة</h3>
          <p className="text-sm">متخصصون في إنشاء وصيانة حمامات السباحة وشبكات المياه.</p>
        </div>
        <div>
          <h3 className="text-white font-bold mb-3">روابط سريعة</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/services">الخدمات</Link></li>
            <li><Link href="/products">المتجر</Link></li>
            <li><Link href="/quote">طلب عرض سعر</Link></li>
            <li><Link href="/contact">اتصل بنا</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-3">تواصل معنا</h3>
          <p className="text-sm">الهاتف: 01000000000</p>
          <p className="text-sm">البريد: info@yourdomain.com</p>
        </div>
      </div>
      <p className="text-center text-xs mt-8 text-primary-300">
        © {new Date().getFullYear()} اسم الشركة. جميع الحقوق محفوظة.
      </p>
    </footer>
  );
}
