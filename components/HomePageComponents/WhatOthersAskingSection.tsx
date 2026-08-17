'use client';

import { questionsData } from '@/json/mock/demo.mock';
import { WhatOthersAskingWrapper } from '@/styles/StyledComponents/WhatOthersAskingWrapper';
import { Box, Button, Container, Grid, Typography } from '@mui/material';
import Link from 'next/link';
import * as React from 'react';
import AskingCard from './AskingCard';

const WhatOthersAskingSection = () => {
  return (
    <WhatOthersAskingWrapper>
      <Container maxWidth='lg'>
        <Grid container spacing={6} alignItems='center'>
          {/* Left Column - Zodiac Wheel Graphic */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box className='zodiac-wheel-wrapper'>
              <svg
                className='zodiac-wheel-svg'
                viewBox='0 0 300 300'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <circle cx='150' cy='150' r='140' fill='#FFFDF9' stroke='#E5DCCF' strokeWidth='2' />
                <circle cx='150' cy='150' r='100' fill='#FAF3E8' stroke='#D4AF37' strokeWidth='1.5' strokeDasharray='4 2' />
                <circle cx='150' cy='150' r='60' fill='#FFFFFF' stroke='#E5DCCF' strokeWidth='1' />

                {/* Segment lines */}
                <path d='M150 10 L150 290 M10 150 L290 150 M51 51 L249 249 M51 249 L249 51' stroke='#E5DCCF' strokeWidth='1' opacity='0.5' />

                {/* Decorative Zodiac Symbols */}
                <text x='150' y='32' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♈</text>
                <text x='210' y='50' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♉</text>
                <text x='255' y='95' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♊</text>
                <text x='270' y='155' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♋</text>
                <text x='255' y='215' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♌</text>
                <text x='210' y='260' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♍</text>
                <text x='150' y='278' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♎</text>
                <text x='90' y='260' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♏</text>
                <text x='45' y='215' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♐</text>
                <text x='30' y='155' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♑</text>
                <text x='45' y='95' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♒</text>
                <text x='90' y='50' textAnchor='middle' fill='#D4AF37' fontSize='16' fontWeight='bold'>♓</text>
              </svg>

              {/* Center Logo Emblem */}
              <Box className='center-logo-emblem'>
                <Typography className='logo-txt'>D</Typography>
              </Box>
            </Box>
          </Grid>

          {/* Right Column - Questions Stack */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box className='asking-content'>
              <Typography variant='h2' className='section-title'>
                What others <span className='highlight'>are asking?</span>
              </Typography>

              <Box className='questions-stack'>
                {questionsData.map((item) => (
                  <AskingCard
                    key={`q_${item.id}`}
                    id={item.id}
                    question={item.question}
                    answersCount={item.answersCount}
                    viewsCount={item.viewsCount}
                  />
                ))}
              </Box>

              <Button component={Link} href='/questions' className='see-all-btn'>
                See All
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </WhatOthersAskingWrapper>
  );
};

export default WhatOthersAskingSection;
