import AboutSection from '@/components/ServicesComponents/AboutSection';
import AstrologerProfileHeader from '@/components/ServicesComponents/AstrologerProfileHeader';
import ServicesGridSection from '@/components/ServicesComponents/ServicesGridSection';
import Wrapper from '@/layout/wrapper/Wrapper';
import React from 'react';

const Services = () => {
  return (
    <Wrapper>
      <AstrologerProfileHeader />
      <ServicesGridSection />
      <AboutSection />
    </Wrapper>
  );
};

export default Services;