import { Navbar } from './components/Navbar';
import { HeroOverview } from './components/HeroOverview';
import { PremiumBento } from './components/PremiumBento';
import { LocationSection } from './components/LocationSection';
import { FloorPlanSection } from './components/FloorPlanSection';
import { CommunitySection } from './components/CommunitySection';
import { ReservationSection } from './components/ReservationSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F2EDE4] text-[#1C1917]">
      <Navbar />
      <main className="flex-1">
        <HeroOverview />
        <PremiumBento />
        <LocationSection />
        <FloorPlanSection />
        <CommunitySection />
        <ReservationSection />
      </main>
      <Footer />
    </div>
  );
}
