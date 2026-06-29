// app/about/page.tsx
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'من نحن',
  description: 'تعرف على قصة شركتنا وخبرتنا في مجال حمامات السباحة وشبكات المياه.',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main dir="rtl" className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-primary-800 mb-6">من نحن</h1>
        <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
          <p>
            تأسست شركتنا بهدف تقديم حلول متكاملة في مجال إنشاء وصيانة حمامات السباحة وشبكات
            المياه، بخبرة تمتد لسنوات طويلة في السوق المحلي.
          </p>
          <p>
            نعتمد على فريق من المهندسين والفنيين المتخصصين، ونستخدم أفضل المواد والمعدات
            لضمان جودة وعمر افتراضي طويل لكل مشروع نقوم به.
          </p>
          <h2 className="text-xl font-bold text-primary-700 mt-8">رؤيتنا</h2>
          <p>أن نكون الخيار الأول لعملائنا في مجال حمامات السباحة وشبكات المياه.</p>
          <h2 className="text-xl font-bold text-primary-700 mt-8">قيمنا</h2>
          <ul className="list-disc pr-6">
            <li>الجودة في كل تفصيلة</li>
            <li>الالتزام بالمواعيد</li>
            <li>الشفافية في التسعير</li>
            <li>خدمة ما بعد البيع</li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
