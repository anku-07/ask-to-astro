'use client';

import { specialServicesData } from '@/json/mock/demo.mock';
import { SpecialServicesWrapper } from '@/styles/StyledComponents/SpecialServicesWrapper';
import { Container, Grid, Typography } from '@mui/material';
import * as React from 'react';
import SpecialServiceCard from './SpecialServiceCard';

const SpecialServicesSection = () => {
  return (
    <SpecialServicesWrapper>
      <Container maxWidth='lg'>
        <Typography variant='h2' className='section-title'>
          Special <span className='highlight'>Services</span>
        </Typography>

        <Grid container spacing={3}>
          {specialServicesData.map((item) => (
            <Grid key={`special_${item.id}`} size={{ xs: 12, sm: 6, md: 3 }}>
              <SpecialServiceCard
                id={item.id}
                title={item.title}
                subtitle={item.subtitle}
                route={item.route}
                bgColor={item.bgColor}
                Icon={item.Icon}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </SpecialServicesWrapper>
  );
};

export default SpecialServicesSection;
