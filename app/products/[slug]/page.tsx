// app/products/[slug]/page.tsx
import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AddToCartButton from '@/components/AddToCartButton';

type Props = { params: { slug: string } };

async function getProduct(slug: string) {
  const supabase = createClient();
  const { data } = await supabase.from('products').select('*').eq('slug', slug).single();
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params.slug);
  if (!product) return {};

  return {
    title: product.meta_title || product.name,
    description: product.meta_description || product.description,
    openGraph: {
      title: product.meta_title || product.name,
      description: product.meta_description || product.description,
      images: product.image_url ? [product.image_url] : [],
    },
    alternates: { canonical: `/products/${product.slug}` },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const product = await getProduct(params.slug);
  if (!product || !product.is_published) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image_url,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: product.currency,
      availability:
        product.stock_status === 'in_stock'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      <Header />
      <main dir="rtl" className="max-w-5xl mx-auto px-4 py-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="relative h-80 bg-gray-100 rounded-xl overflow-hidden">
            {product.image_url && (
              <Image src={product.image_url} alt={product.name} fill className="object-cover" />
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-primary-800 mb-2">{product.name}</h1>
            <p className="text-gray-500 mb-4">{product.description}</p>
            <p className="text-2xl font-bold text-primary-700 mb-6">
              {product.price} {product.currency}
            </p>
            <AddToCartButton product={product} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
