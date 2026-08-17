'use client';

import { guideListDetailedData } from '@/json/mock/demo.mock';
import { GuideListWrapper } from '@/styles/StyledComponents/GuideListWrapper';
import { Box, Container, Grid } from '@mui/material';
import * as React from 'react';

import GuideListHeaderFilter from './GuideListHeaderFilter';
import GuideListItemCard from './GuideListItemCard';

const GuideListContent = () => {
  return (
    <GuideListWrapper>
      <Container maxWidth='lg'>
        {/* Header Search & Filter Bar */}
        <GuideListHeaderFilter />

        {/* Cards Grid Box Container */}
        <Box className='guide-cards-container'>
          <Grid container spacing={3}>
            {guideListDetailedData.map((guide, idx) => (
              <Grid key={`guide_item_${guide.id}_${idx}`} size={{ xs: 12, md: 6 }}>
                <GuideListItemCard
                  id={guide.id}
                  name={guide.name}
                  specialties={guide.specialties}
                  languages={guide.languages}
                  location={guide.location}
                  rating={guide.rating}
                  ratingsCount={guide.ratingsCount}
                  followers={guide.followers}
                  repeatPercentage={guide.repeatPercentage}
                  consultationsCount={guide.consultationsCount}
                  image={guide.image}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </GuideListWrapper>
  );
};

export default GuideListContent;
