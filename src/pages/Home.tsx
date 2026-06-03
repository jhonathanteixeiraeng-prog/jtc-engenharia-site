import { Navigation } from '@/sections/Navigation';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { BackToTop } from '@/components/BackToTop';
import { HeroSection } from '@/sections/HeroSection';
import { ServicosSection } from '@/sections/ServicosSection';
import { SobreSection } from '@/sections/SobreSection';
import { DiferenciaisSection } from '@/sections/DiferenciaisSection';
import { SetoresSection } from '@/sections/SetoresSection';
import { NormasSection } from '@/sections/NormasSection';
import { BlogSection } from '@/sections/BlogSection';
import { ClientsSection } from '@/sections/ClientsSection';
import { CTASection } from '@/sections/CTASection';
import { ContatoSection } from '@/sections/ContatoSection';
import { Footer } from '@/sections/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <ServicosSection />
        <SobreSection />
        <DiferenciaisSection />
        <SetoresSection />
        <NormasSection />
        <BlogSection />
        <ClientsSection />
        <CTASection />
        <ContatoSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
