/** @type {import('tailwindcss').Config} */
// إعدادات Tailwind مع دعم اللغة العربية RTL
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // خط عربي احترافي - يجب تحميله في app/layout.tsx
        sans: ['var(--font-cairo)', 'sans-serif'],
      },
      colors: {
        // ألوان الهوية البصرية لشركة المقاولات (أزرق مائي / فيروزي)
        primary: {
          50: '#eefbff',
          100: '#d6f3ff',
          200: '#b0e9ff',
          300: '#7adcff',
          400: '#3ec8ff',
          500: '#14acf0',
          600: '#0a8acc',
          700: '#0c6ea3',
          800: '#115d86',
          900: '#134e71',
        },
        secondary: {
          500: '#0f766e', // أخضر فيروزي - مرتبط بالمياه
        },
      },
    },
  },
  // ملاحظة: Tailwind لا يحتاج لإضافة خاصة للـ RTL
  // بل نضبط dir="rtl" في <html> ضمن app/layout.tsx
  // ونستخدم خصائص logical properties (ms-, me-, ps-, pe-) بدل (ml-, mr-)
  plugins: [],
};
