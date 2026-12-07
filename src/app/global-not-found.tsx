import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import './globals.css';

import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/Logo';

export const metadata: Metadata = {
  title: 'الصفحة غير موجودة | Mansoob',
  robots: { index: false, follow: false },
};

/* A static host serves one 404 page for both languages. */
export default function NotFound() {
  return (
    <html lang="ar" dir="rtl">
      <body className="grid-paper min-h-screen">
        <main className="wrap grid gap-10 py-20">
          <Logo lang="ar" height={42} />
          <div>
            <p className="level-mark mb-4 flex items-center gap-2 font-semibold">
              <span className="ltr">404</span>
            </p>
            <h1 className="text-3xl font-bold">هذه الصفحة غير موجودة</h1>
            <p className="mt-2 text-moss">ربما تغيّر عنوانها أو كُتب خطأ.</p>
            <Link href="/ar/" className="btn btn-primary mt-5">
              العودة إلى الرئيسية
            </Link>
          </div>
          <div lang="en" dir="ltr" className="border-t-2 border-pine pt-8">
            <h2 className="text-2xl font-bold">This page does not exist</h2>
            <p className="mt-2 text-moss">Its address may have changed or been mistyped.</p>
            <Link href="/en/" className="btn mt-5 bg-surface">
              Back to the home page
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
