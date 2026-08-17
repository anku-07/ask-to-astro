'use client';

import { subServicesPackagesData } from '@/json/mock/demo.mock';
import { ServiceDetailSectionWrapper } from '@/styles/StyledComponents/ServiceDetailSectionWrapper';
import { Box, Container, Grid, Typography } from '@mui/material';
import * as React from 'react';

import SubServicePackageCard from './SubServicePackageCard';

export interface IServiceDetailSectionProps {
  serviceTitle?: string;
  serviceDescription?: string;
}

const ServiceDetailSection: React.FC<IServiceDetailSectionProps> = ({
  serviceTitle = 'Tarot Services',
  serviceDescription = 'Lorem ipsum dolor sit amet consectetur. Massa cras in dictum tempus scelerisque elit. Lectus lectus morbi aliquam nam faucibus vulputate. Lorem ipsum dolor sit amet consectetur. Massa cras in dictum tempus scelerisque elit. Lectus lectus morbi aliquam nam faucibus vulputate. Lorem ipsum dolor sit amet consectetur. Massa cras in dictum tempus scelerisque elit. Lectus lectus morbi aliquam nam faucibus vulputate.',
}) => {
  return (
    <ServiceDetailSectionWrapper>
      <Container maxWidth='lg'>
        <Box className='detail-card-box'>
          <Typography variant='h2' className='detail-heading'>
            {serviceTitle}
          </Typography>

          <Typography className='detail-desc'>
            {serviceDescription}
          </Typography>

          <Grid container spacing={3}>
            {subServicesPackagesData.map((pkg, idx) => (
              <Grid key={`sub_pkg_${pkg.id}_${idx}`} size={{ xs: 12, md: 6 }}>
                <SubServicePackageCard
                  id={pkg.id}
                  title={pkg.title}
                  rating={pkg.rating}
                  reviewsCount={pkg.reviewsCount}
                  duration={pkg.duration}
                  chatPrice={pkg.chatPrice}
                  callPrice={pkg.callPrice}
                  videoPrice={pkg.videoPrice}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </ServiceDetailSectionWrapper>
  );
};

export default ServiceDetailSection;
