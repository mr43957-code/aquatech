// app/layout.tsx
import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

// Meta Tags الافتراضية - تُستبدل بـ metadata في كل صفحة فرعية عند الحاجة
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'),
  title: {
    default: 'اسم الشركة | حمامات سباحة وشبكات مياه',
    template: '%s | اسم الشركة',
  },
  description: 'متخصصون في إنشاء وصيانة حمامات السباحة وشبكات المياه باحترافية وجودة عالية.',
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    siteName: 'اسم الشركة',
  },
  alternates: {
    canonical: '/',
  },
};

// JSON-LD لبيانات المؤسسة (Organization Schema) - يظهر في كل صفحات الموقع
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'اسم الشركة',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com',
  description: 'متخصصون في إنشاء وصيانة حمامات السباحة وشبكات المياه.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="font-sans bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
