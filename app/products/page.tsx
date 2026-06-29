// app/products/page.tsx
import { createClient } from '@/lib/supabase/server';
import type { Metadata } from 'next';
import ProductCard from '@/components/ProductCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Meta Tags ديناميكية لصفحة المنتجات
export const metadata: Metadata = {
  title: 'منتجات حمامات السباحة ومستلزماتها | اسم الشركة',
  description: 'تصفح مجموعتنا من المضخات والفلاتر والمواد الكيميائية لحمامات السباحة بأفضل الأسعار.',
  openGraph: {
    title: 'منتجات حمامات السباحة ومستلزماتها',
    description: 'تصفح مجموعتنا من المضخات والفلاتر والمواد الكيميائية لحمامات السباحة.',
    type: 'website',
  },
};

export default async function ProductsPage() {
  const supabase = createClient();
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false });

  // JSON-LD Schema Markup لقائمة المنتجات
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: (products || []).map((p, idx) => ({
      '@type': 'Product',
      position: idx + 1,
      name: p.name,
      description: p.description,
      image: p.image_url,
      offers: {
        '@type': 'Offer',
        price: p.price,
        priceCurrency: p.currency,
      },
    })),
  };

  return (
    <>
      <Header />
      <main dir="rtl" className="max-w-7xl mx-auto px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <h1 className="text-3xl font-bold text-primary-800 mb-8">منتجاتنا</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {!products?.length && (
          <p className="text-gray-500 col-span-full text-center py-10">
            لا توجد منتجات متاحة حالياً.
          </p>
        )}
      </div>
      </main>
      <Footer />
    </>
  );
}
