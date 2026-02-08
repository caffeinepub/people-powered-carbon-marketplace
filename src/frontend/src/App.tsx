import { useState } from 'react';
import LandingHeader from './components/landing/LandingHeader';
import HeroSection from './components/landing/sections/HeroSection';
import ProblemSection from './components/landing/sections/ProblemSection';
import OpportunitySection from './components/landing/sections/OpportunitySection';
import SolutionFlowSection from './components/landing/sections/SolutionFlowSection';
import TechnologySection from './components/landing/sections/TechnologySection';
import BusinessModelSection from './components/landing/sections/BusinessModelSection';
import WhyWeWinSection from './components/landing/sections/WhyWeWinSection';
import VisionCtaSection from './components/landing/sections/VisionCtaSection';
import LandingFooter from './components/landing/LandingFooter';
import ContactModal from './components/landing/ContactModal';

function App() {
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [contactIntent, setContactIntent] = useState<string>('');

    const openContactModal = (intent?: string) => {
        setContactIntent(intent || '');
        setIsContactModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-background">
            <LandingHeader onCtaClick={() => openContactModal()} />
            
            <main>
                <HeroSection onCtaClick={() => openContactModal('Join the Climate Economy')} />
                <ProblemSection />
                <OpportunitySection />
                <SolutionFlowSection />
                <TechnologySection />
                <BusinessModelSection />
                <WhyWeWinSection />
                <VisionCtaSection onCtaClick={openContactModal} />
            </main>

            <LandingFooter />

            <ContactModal 
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
                intent={contactIntent}
            />
        </div>
    );
}

export default App;
