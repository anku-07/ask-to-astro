'use client';

import { guidesData } from '@/json/mock/demo.mock';
import { GuidesWrapper } from '@/styles/StyledComponents/GuidesWrapper';
import { Box, Button, Container, Grid, Typography } from '@mui/material';
import Link from 'next/link';
import * as React from 'react';
import GuideCard from './GuideCard';

const GuidesSection = () => {
  return (
    <GuidesWrapper>
      <Container maxWidth='lg'>
        {/* Top Header Row */}
        <Box className='guides-top-bar'>
          <Typography variant='h2' className='section-title'>
            Our <span className='highlight'>Guides</span>
          </Typography>

          <Button component={Link} href='/guide-list/' className='see-all-btn'>
            See All
          </Button>
        </Box>

        {/* Guides Grid */}
        <Grid container spacing={3}>
          {guidesData.map((guide) => (
            <Grid key={`guide_${guide.id}`} size={{ xs: 12, sm: 6, md: 3 }}>
              <GuideCard
                id={guide.id}
                name={guide.name}
                specialties={guide.specialties}
                experience={guide.experience}
                location={guide.location}
                rating={guide.rating}
                image={guide.image}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </GuidesWrapper>
  );
};

export default GuidesSection;
