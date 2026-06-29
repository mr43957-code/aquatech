// app/faq/page.tsx
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'الأسئلة الشائعة',
  description: 'إجابات على أكثر الأسئلة شيوعاً حول خدماتنا في حمامات السباحة وشبكات المياه.',
};

const faqs = [
  {
    q: 'كم تستغرق مدة إنشاء حمام سباحة؟',
    a: 'تختلف المدة حسب حجم وتصميم الحمام، وتتراوح غالباً بين 3 إلى 6 أسابيع.',
  },
  {
    q: 'هل تقدمون خدمة الصيانة الدورية؟',
    a: 'نعم، نقدم عقود صيانة دورية شهرية وسنوية لجميع أنواع حمامات السباحة.',
  },
  {
    q: 'هل يمكنني طلب عرض سعر مجاني؟',
    a: 'بالتأكيد، يمكنك تعبئة نموذج طلب عرض السعر وسنتواصل معك خلال 24 ساعة.',
  },
  {
    q: 'ما هي مناطق التغطية لديكم؟',
    a: 'نخدم جميع المحافظات، ويمكن التواصل معنا للتأكد من تغطية منطقتك.',
  },
];

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <Header />
      <main dir="rtl" className="max-w-3xl mx-auto px-4 py-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <h1 className="text-3xl font-bold text-primary-800 mb-8">الأسئلة الشائعة</h1>
        <div className="space-y-4">
          {faqs.map((f, idx) => (
            <details key={idx} className="bg-white rounded-xl shadow p-4">
              <summary className="font-semibold cursor-pointer text-primary-700">{f.q}</summary>
              <p className="text-gray-600 mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
