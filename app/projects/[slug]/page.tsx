// app/projects/[slug]/page.tsx
import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

type Props = { params: { slug: string } };

async function getProject(slug: string) {
  const supabase = createClient();
  const { data } = await supabase.from('projects').select('*').eq('slug', slug).single();
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: { images: project.cover_image_url ? [project.cover_image_url] : [] },
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const project = await getProject(params.slug);
  if (!project || !project.is_published) notFound();

  const gallery: string[] = Array.isArray(project.gallery) ? project.gallery : [];

  return (
    <>
      <Header />
      <main dir="rtl" className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-primary-800 mb-2">{project.title}</h1>
        <p className="text-gray-500 mb-6">{project.location}</p>

        <div className="relative h-80 bg-gray-100 rounded-xl overflow-hidden mb-6">
          {project.cover_image_url && (
            <Image src={project.cover_image_url} alt={project.title} fill className="object-cover" />
          )}
        </div>

        <p className="text-gray-700 mb-8 whitespace-pre-line">{project.description}</p>

        {!!gallery.length && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {gallery.map((url, idx) => (
              <div key={idx} className="relative h-40 rounded-lg overflow-hidden bg-gray-100">
                <Image src={url} alt={`${project.title} ${idx + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
