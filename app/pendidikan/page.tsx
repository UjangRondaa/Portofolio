import type { Metadata } from 'next';
import Education from '@/components/Education';

export const metadata: Metadata = { title: 'Education' };

export default function Page() {
  return (
    <main className="pt-6 sm:pt-16 lg:pt-32">
      <Education />
    </main>
  );
}
