import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IdentitySection } from './components/IdentitySection';
import { UniversitiesSection } from './components/UniversitiesSection';
import { ClubAndCampaignsSection } from './components/ClubAndCampaignsSection';
import { SummitAndEventsSection } from './components/SummitAndEventsSection';
import { RoadmapBudgetSection } from './components/RoadmapBudgetSection';
import { OutreachAndJoinSection } from './components/OutreachAndJoinSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F9F7] text-[#11222C]" dir="rtl">
      <Navbar />
      <main>
        <HeroSection />
        <IdentitySection />
        <UniversitiesSection />
        <ClubAndCampaignsSection />
        <SummitAndEventsSection />
        <RoadmapBudgetSection />
        <OutreachAndJoinSection />
      </main>
    </div>
  );
}
