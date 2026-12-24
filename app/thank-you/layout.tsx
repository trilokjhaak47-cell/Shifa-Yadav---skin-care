import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Thank You | Dr. Shifa Yadav Dermatology Clinic',
  description: 'Thank you for submitting your appointment request with Dr. Shifa Yadav Dermatology Clinic in Gurugram.',
  alternates: {
    canonical: '/thank-you',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
