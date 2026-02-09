import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ObjectiveSection from '@/components/ObjectiveSection';
import AudienceSection from '@/components/AudienceSection';
import BudgetSection from '@/components/BudgetSection';
import StrategySection from '@/components/StrategySection';
import FunnelSection from '@/components/FunnelSection';
import OptimizationSection from '@/components/OptimizationSection';
import OutcomesSection from '@/components/OutcomesSection';
import CreativesSection from '@/components/CreativesSection';
import LandingPageSection from '@/components/LandingPageSection';
import AnalyticsSection from '@/components/AnalyticsSection';
import ClosingSection from '@/components/ClosingSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950">
      <Navigation />
      <Hero />

      <div className="section-divider" />
      <ObjectiveSection />

      <div className="section-divider" />
      <AudienceSection />

      <div className="section-divider" />
      <BudgetSection />

      <div className="section-divider" />
      <StrategySection />

      <div className="section-divider" />
      <FunnelSection />

      <div className="section-divider" />
      <OptimizationSection />

      <div className="section-divider" />
      <OutcomesSection />

      <div className="section-divider" />
      <CreativesSection />

      <div className="section-divider" />
      <LandingPageSection />

      <div className="section-divider" />
      <AnalyticsSection />

      <div className="section-divider" />
      <ClosingSection />

      <Footer />
    </main>
  );
}
