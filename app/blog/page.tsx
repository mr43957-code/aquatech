// app/blog/page.tsx
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'المدونة',
  description: 'مقالات ونصائح حول حمامات السباحة وشبكات المياه وصيانتها.',
};

export default async function BlogPage() {
  const supabase = createClient();
  const { data: articles } = await supabase
    .from('articles')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false });

  return (
    <>
      <Header />
      <main dir="rtl" className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-primary-800 mb-8">المدونة</h1>
        <div className="space-y-6">
          {articles?.map((a) => (
            <Link key={a.id} href={`/blog/${a.slug}`} className="block bg-white rounded-xl shadow hover:shadow-lg p-6">
              <h2 className="font-semibold text-xl text-primary-700 mb-2">{a.title}</h2>
              <p className="text-gray-500 text-sm">{a.excerpt}</p>
            </Link>
          ))}
          {!articles?.length && <p className="text-gray-500 text-center">لا توجد مقالات منشورة حالياً.</p>}
        </div>
      </main>
      <Footer />
    </>
  );
}
