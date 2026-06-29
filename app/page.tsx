// app/page.tsx
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'الرئيسية',
  description: 'متخصصون في إنشاء وصيانة حمامات السباحة وشبكات المياه باحترافية وجودة عالية. اطلب عرض سعر مجاني الآن.',
};

export default async function HomePage() {
  const supabase = createClient();

  const [{ data: services }, { data: projects }] = await Promise.all([
    supabase.from('services').select('*').eq('is_published', true).order('sort_order').limit(6),
    supabase.from('projects').select('*').eq('is_published', true).order('created_at', { ascending: false }).limit(3),
  ]);

  return (
    <>
      <Header />
      <main dir="rtl">
        {/* قسم البطل Hero */}
        <section className="bg-primary-800 text-white py-20 px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            خبراء حمامات السباحة وشبكات المياه
          </h1>
          <p className="text-primary-100 max-w-2xl mx-auto mb-8">
            نقدم خدمات إنشاء وصيانة حمامات السباحة وشبكات المياه بأعلى معايير الجودة والاحترافية.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/quote" className="bg-white text-primary-800 font-semibold px-6 py-3 rounded-lg">
              طلب عرض سعر مجاني
            </Link>
            <Link href="/services" className="border border-white px-6 py-3 rounded-lg">
              تصفح خدماتنا
            </Link>
          </div>
        </section>

        {/* قسم الخدمات */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-primary-800 mb-8 text-center">خدماتنا</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services?.map((s) => (
              <Link
                key={s.id}
                href={`/services/${s.slug}`}
                className="bg-white rounded-xl shadow hover:shadow-lg transition p-6 block"
              >
                <h3 className="font-semibold text-lg mb-2 text-primary-700">{s.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-3">{s.description}</p>
              </Link>
            ))}
            {!services?.length && (
              <p className="text-gray-500 col-span-full text-center">لا توجد خدمات منشورة حالياً.</p>
            )}
          </div>
        </section>

        {/* قسم أحدث المشاريع */}
        {!!projects?.length && (
          <section className="bg-gray-100 py-16 px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold text-primary-800 mb-8 text-center">أحدث مشاريعنا</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {projects.map((p) => (
                  <Link key={p.id} href={`/projects/${p.slug}`} className="block rounded-xl overflow-hidden shadow bg-white">
                    <div className="relative h-48 w-full bg-gray-200">
                      {p.cover_image_url && (
                        <Image src={p.cover_image_url} alt={p.title} fill className="object-cover" />
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold">{p.title}</h3>
                      <p className="text-sm text-gray-500">{p.location}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* قسم دعوة للمتجر */}
        <section className="max-w-6xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-primary-800 mb-4">تحتاج مستلزمات حمام السباحة؟</h2>
          <p className="text-gray-500 mb-6">تصفح متجرنا من المضخات والفلاتر والمواد الكيميائية.</p>
          <Link href="/products" className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg">
            زيارة المتجر
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
