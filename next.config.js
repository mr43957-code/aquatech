/** @type {import('next').NextConfig} */
// إعدادات Next.js | Next.js configuration
const nextConfig = {
  images: {
    // السماح بتحميل الصور من Supabase Storage
    // Allow images from Supabase Storage bucket
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // تفعيل ضغط الاستجابة لتحسين السرعة (SEO factor)
  compress: true,
  reactStrictMode: true,
  // إعادة كتابة الروابط لتكون صديقة للسيو إن لزم
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
