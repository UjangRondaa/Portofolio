import { guestbookReady } from './guestbook';

// label: Bahasa Indonesia (footer), labelEn: Bahasa Inggris (menu garis tiga & transisi halaman).
export type NavLink = { href: string; label: string; labelEn: string };

// Halaman yang muncul di menu dan footer.
export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home', labelEn: 'Home' },
  { href: '/tentang', label: 'About', labelEn: 'About' },
  { href: '/proyek', label: 'Projects', labelEn: 'Projects' },
  { href: '/keahlian', label: 'Skills', labelEn: 'Skills' },
  { href: '/pendidikan', label: 'Education', labelEn: 'Education' },
  { href: '/sertifikat', label: 'Certificates', labelEn: 'Certificates' },
  ...(guestbookReady ? [{ href: '/pesan', label: 'Comment', labelEn: 'Comment' }] : []),
  { href: '/kontak', label: 'Contact', labelEn: 'Contact' },
];

export function labelFor(path: string) {
  return NAV_LINKS.find((l) => l.href === path)?.labelEn ?? '';
}
