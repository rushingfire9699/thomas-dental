import type { ComponentType } from 'react';
import HomePage from '@/pages/home';
import AboutPage from '@/pages/about';
import ServicesPage from '@/pages/services';
import NewPatientsPage from '@/pages/new-patients';
import ContactPage from '@/pages/contact';
import PrivacyPage from '@/pages/privacy';
import AccessibilityPage from '@/pages/accessibility';

export type SitePage = {
  path: string;
  title: string;
  description: string;
  component: ComponentType;
  priority: number;
};

export const sitePages: SitePage[] = [
  {
    path: '/',
    title: 'Thomas Dental | Dentist in Boca Raton, FL | Dr. Chase Thomas',
    description:
      'Thomas Dental is a private family and general dental practice in Boca Raton, Florida, led by Dr. Chase Thomas, DMD. Discover personalized, comprehensive dental care in a comfortable and welcoming environment.',
    component: HomePage,
    priority: 1,
  },
  {
    path: '/about',
    title: 'About Dr. Chase Thomas | Thomas Dental in Boca Raton',
    description:
      'Meet Dr. Chase Thomas, DMD, and learn about the thoughtful, personalized approach to family and general dentistry at Thomas Dental in Boca Raton, Florida.',
    component: AboutPage,
    priority: 0.8,
  },
  {
    path: '/services',
    title: 'Dental Services in Boca Raton, FL | Thomas Dental',
    description:
      'Explore family, general, restorative, and cosmetic dental services at Thomas Dental in Boca Raton, including crowns, implants, veneers, and clear aligners.',
    component: ServicesPage,
    priority: 0.9,
  },
  {
    path: '/new-patients',
    title: 'New Patients | Thomas Dental in Boca Raton, FL',
    description:
      'Learn what to expect at your first visit to Thomas Dental in Boca Raton. Our team makes new patient visits informative, comfortable, and centered around you.',
    component: NewPatientsPage,
    priority: 0.8,
  },
  {
    path: '/contact',
    title: 'Contact Thomas Dental | Boca Raton Dentist',
    description:
      'Contact Thomas Dental in Boca Raton, Florida, to ask a question or request an appointment. Find our address, phone number, office hours, and directions.',
    component: ContactPage,
    priority: 0.8,
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Thomas Dental',
    description:
      'Read the Thomas Dental website privacy policy to learn how information shared through this informational site is handled.',
    component: PrivacyPage,
    priority: 0.2,
  },
  {
    path: '/accessibility',
    title: 'Accessibility | Thomas Dental',
    description:
      'Learn about Thomas Dental’s commitment to an accessible website and how to contact the practice if you need assistance.',
    component: AccessibilityPage,
    priority: 0.2,
  },
];
