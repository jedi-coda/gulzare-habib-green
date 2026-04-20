import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { AnnouncementsSection } from "@/components/AnnouncementsSection";
import { BuildVisionSection } from "@/components/BuildVisionSection";
import { OurStorySection } from "@/components/OurStorySection";
import { CommunitySection } from "@/components/CommunitySection";
import { PrayerTimesSection } from "@/components/PrayerTimesSection";
import { DonateSection } from "@/components/DonateSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <AnnouncementsSection />
        <BuildVisionSection />
        <OurStorySection />
        <CommunitySection />
        <PrayerTimesSection />
        <DonateSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
