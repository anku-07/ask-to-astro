'use client';

import { astrologerServicesGridData } from '@/json/mock/demo.mock';
import { ServicesGridWrapper } from '@/styles/StyledComponents/ServicesGridWrapper';
import { Box, Container, Grid, Typography } from '@mui/material';
import * as React from 'react';

import ServiceDetailSection from './ServiceDetailSection';
import ServiceGridItemCard from './ServiceGridItemCard';

const ServicesGridSection = () => {
  const [selectedServiceId, setSelectedServiceId] = React.useState<string | null>(null);

  const selectedService = React.useMemo(() => {
    return astrologerServicesGridData.find((s) => s.id === selectedServiceId) || null;
  }, [selectedServiceId]);

  return (
    <>
      <ServicesGridWrapper>
        <Container maxWidth='lg'>
          <Box className='services-card-box'>
            <Typography variant='h2' className='services-title'>
              Services
            </Typography>

            <Box className='services-title-divider' />

            <Grid container spacing={3}>
              {astrologerServicesGridData.map((service) => (
                <Grid key={`service_item_${service.id}`} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Box
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedServiceId((prev) => (prev === service.id ? null : service.id));
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <ServiceGridItemCard
                      id={service.id}
                      title={service.title}
                      route='#'
                      Icon={service.Icon}
                    />
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </ServicesGridWrapper>

      {/* Selected Service Details & Sub-Packages Section - Shown ONLY when a service card is clicked */}
      {selectedService && (
        <ServiceDetailSection serviceTitle={selectedService.title} />
      )}
    </>
  );
};

export default ServicesGridSection;
