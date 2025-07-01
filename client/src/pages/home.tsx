import { useEffect } from "react";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import HowToPaySection from "@/components/how-to-pay-section";
import BenefitsSection from "@/components/benefits-section";
import NewFeatureSection from "@/components/new-feature-section";
import PopularServicesSection from "@/components/popular-services-section";
import PersonalizedFeaturesSection from "@/components/personalized-features-section";
import HelpSection from "@/components/help-section";
import Footer from "@/components/footer";

export default function Home() {
  useEffect(() => {
    // Add ripple effect to all buttons
    const handleButtonClick = (e: MouseEvent) => {
      const button = e.currentTarget as HTMLElement;
      const ripple = document.createElement('span');
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      
      button.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    };

    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
      button.addEventListener('click', handleButtonClick);
    });

    return () => {
      buttons.forEach(button => {
        button.removeEventListener('click', handleButtonClick);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <HowToPaySection />
        <BenefitsSection />
        <NewFeatureSection />
        <PopularServicesSection />
        <PersonalizedFeaturesSection />
        <HelpSection />
      </main>
      <Footer />
    </div>
  );
}
