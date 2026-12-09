import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedProperties from '../components/home/FeaturedProperties';
import StatsSection from '../components/home/StatsSection';
import DifferentialsSection from '../components/home/DifferentialsSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import BlogPreview from '../components/home/BlogPreview';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProperties />
      <StatsSection />
      <DifferentialsSection />
      <TestimonialsSection />
      <BlogPreview />
      <CTASection />
    </>
  );
}