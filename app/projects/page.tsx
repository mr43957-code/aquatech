// app/projects/page.tsx
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'مشاريعنا',
  description: 'استعرض أحدث مشاريعنا في إنشاء حمامات السباحة وشبكات المياه.',
};

export default async function ProjectsPage() {
  const supabase = createClient();
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false });

  return (
    <>
      <Header />
      <main dir="rtl" className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-primary-800 mb-8">مشاريعنا</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects?.map((p) => (
            <Link key={p.id} href={`/projects/${p.slug}`} className="block bg-white rounded-xl shadow hover:shadow-lg overflow-hidden">
              <div className="relative h-48 bg-gray-100">
                {p.cover_image_url && <Image src={p.cover_image_url} alt={p.title} fill className="object-cover" />}
              </div>
              <div className="p-4">
                <h2 className="font-semibold">{p.title}</h2>
                <p className="text-sm text-gray-500">{p.location}</p>
              </div>
            </Link>
          ))}
          {!projects?.length && <p className="text-gray-500 col-span-full text-center">لا توجد مشاريع منشورة حالياً.</p>}
        </div>
      </main>
      <Footer />
    </>
  );
}
