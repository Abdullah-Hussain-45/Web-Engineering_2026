import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Trim & Style | Premier Salon & Barber Booking',
  description: 'Book executive haircuts, beard trims, and grooming appointments online.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-slate-100 min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}