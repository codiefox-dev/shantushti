import React from 'react';
import SEO from '../components/common/SEO';
import HeroSection from '../components/home/HeroSection';
import BrandIntroduction from '../components/home/BrandIntroduction';
import ServicesSection from '../components/home/ServicesSection';
import PatientJourney from '../components/home/PatientJourney';
import ProductShowcase from '../components/home/ProductShowcase';
import MobileEyeClinic from '../components/home/MobileEyeClinic';
import WhyChooseUs from '../components/home/WhyChooseUs';
import SharedVision from '../components/home/SharedVision';
import AppointmentSection from '../components/home/AppointmentSection';

export default function HomePage() {
  return (
    <>
      <SEO
        title="Home"
        description="From advanced eye care to thoughtfully selected eyewear, Lunar Shades and Shantushti Eye Centre bring everything together to help you see better and live brighter."
      />
      <HeroSection />
      <BrandIntroduction />
      <ServicesSection />
      <PatientJourney />
      <ProductShowcase />
      <MobileEyeClinic />
      <WhyChooseUs />
      <SharedVision />
      <AppointmentSection />
    </>
  );
}
