import AssurancesSection from '@/components/HomePageComponents/AssurancesSection';
import Banner from '@/components/HomePageComponents/Banner';
import GuidesSection from '@/components/HomePageComponents/GuidesSection';
import RealReviewsSection from '@/components/HomePageComponents/RealReviewsSection';
import ServicesSection from '@/components/HomePageComponents/ServicesSection';
import SpecialServicesSection from '@/components/HomePageComponents/SpecialServicesSection';
import WhatOthersAskingSection from '@/components/HomePageComponents/WhatOthersAskingSection';
import Wrapper from '@/layout/wrapper/Wrapper';

export default function Home() {
  return (
    <Wrapper>
      <Banner />
      <ServicesSection />
      <GuidesSection />
      <SpecialServicesSection />
      <WhatOthersAskingSection />
      <RealReviewsSection />
      <AssurancesSection />
    </Wrapper>
  );
}
