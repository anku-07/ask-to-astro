'use client';

import { servicesData } from '@/json/mock/demo.mock';
import { ServicesWrapper } from '@/styles/StyledComponents/ServicesWrapper';
import { Box, Container } from '@mui/material';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import * as React from 'react';
import ServiceCard from './ServiceCard';

const ServicesSection = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const splideRef = React.useRef<any>(null);

  const handlePrev = () => {
    if (splideRef.current) {
      splideRef.current.splide.go('<');
    }
  };

  const handleNext = () => {
    if (splideRef.current) {
      splideRef.current.splide.go('>');
    }
  };

  const splideOptions = {
    type: 'loop',
    perPage: 4,
    perMove: 1,
    gap: '24px',
    arrows: false,
    pagination: false,
    breakpoints: {
      1024: {
        perPage: 2,
        gap: '16px',
      },
      600: {
        perPage: 1,
        gap: '12px',
      },
    },
  };

  return (
    <ServicesWrapper>
      <Container maxWidth='lg'>
        <Box className='services-container'>
          {/* Previous Arrow */}
          <button className='nav-arrow prev-arrow' onClick={handlePrev} aria-label='Previous'>
            <ChevronLeft size={22} />
          </button>

          {/* Splide Slider */}
          <Box className='splide-slider-container'>
            <Splide ref={splideRef} options={splideOptions}>
              {servicesData.map((service, index) => (
                <SplideSlide key={`service_slide_${index}`}>
                  <ServiceCard
                    title={service.title}
                    subtitle={service.subtitle}
                    route={service.route}
                    Icon={service.Icon}
                  />
                </SplideSlide>
              ))}
            </Splide>
          </Box>

          {/* Next Arrow */}
          <button className='nav-arrow next-arrow' onClick={handleNext} aria-label='Next'>
            <ChevronRight size={22} />
          </button>
        </Box>
      </Container>
    </ServicesWrapper>
  );
};

export default ServicesSection;
