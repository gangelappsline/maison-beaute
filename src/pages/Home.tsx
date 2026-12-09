import { AboutPreview } from '@/components/home/AboutPreview';
import { AcademyPreview } from '@/components/home/AcademyPreview';
import { CallToAction } from '@/components/home/CallToAction';
import { Hero } from '@/components/home/Hero';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { Testimonials } from '@/components/home/Testimonials';
import { TrustStrip } from '@/components/home/TrustStrip';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesPreview />
      <AboutPreview />
      <AcademyPreview />
      <Testimonials />
      <CallToAction />
    </>
  );
}
