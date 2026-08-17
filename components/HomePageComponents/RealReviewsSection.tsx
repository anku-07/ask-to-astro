'use client';

import { reviewsData } from '@/json/mock/demo.mock';
import { ReviewsWrapper } from '@/styles/StyledComponents/ReviewsWrapper';
import { Box, Button, Container, Typography } from '@mui/material';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import Link from 'next/link';
import * as React from 'react';
import ReviewCard from './ReviewCard';

const RealReviewsSection = () => {
  return (
    <ReviewsWrapper>
      <Container maxWidth='lg'>
        {/* Top Bar */}
        <Box className='reviews-top-bar'>
          <Typography variant='h2' className='section-title'>
            Real Users <span className='highlight'>Real Reviews</span>
          </Typography>

          <Button component={Link} href='/reviews' className='see-all-btn'>
            See All
          </Button>
        </Box>

        {/* Reviews Splide Slider */}
        <Box className='splide-reviews-container'>
          <Splide
            options={{
              type: 'loop',
              perPage: 2,
              perMove: 1,
              gap: '24px',
              autoplay: true,
              interval: 3500,
              pauseOnHover: true,
              arrows: false,
              pagination: true,
              breakpoints: {
                900: {
                  perPage: 1,
                },
              },
            }}
          >
            {reviewsData.map((item) => (
              <SplideSlide key={`review_${item.id}`}>
                <ReviewCard
                  id={item.id}
                  userName={item.userName}
                  userImage={item.userImage}
                  rating={item.rating}
                  date={item.date}
                  comment={item.comment}
                />
              </SplideSlide>
            ))}
          </Splide>
        </Box>
      </Container>
    </ReviewsWrapper>
  );
};

export default RealReviewsSection;
