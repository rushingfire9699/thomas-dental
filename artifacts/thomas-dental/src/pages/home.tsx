import Hero from '@/components/Hero';
import BrandIntroduction from '@/components/BrandIntroduction';
import MeetDrThomas from '@/components/MeetDrThomas';
import Services from '@/components/Services';
import WhyThomasDental from '@/components/WhyThomasDental';
import LocationSection from '@/components/LocationSection';
import PatientReviews from '@/components/PatientReviews';
import NewPatientProcess from '@/components/NewPatientProcess';
import FinalCTA from '@/components/FinalCTA';

export default function Home() {
  return (
    <>
      <Hero
        title="Good dentistry starts with trust."
        subtitle="We’re here to make your next visit feel easy."
        primaryCTA={{ label: 'REQUEST AN APPOINTMENT', href: '/contact' }}
        secondaryCTA={{ label: 'MEET DR. THOMAS', href: '/about' }}
        imageSrc="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=82&w=1600&auto=format&fit=crop"
        imageSrcSet="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=78&w=640&auto=format&fit=crop 640w, https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1024&auto=format&fit=crop 1024w, https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=82&w=1600&auto=format&fit=crop 1600w, https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=82&w=2200&auto=format&fit=crop 2200w"
      />
      <BrandIntroduction />
      <MeetDrThomas />
      <Services />
      <WhyThomasDental />
      <LocationSection />
      <PatientReviews />
      <NewPatientProcess />
      <FinalCTA />
    </>
  );
}
