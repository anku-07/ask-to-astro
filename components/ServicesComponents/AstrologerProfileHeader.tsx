'use client';

import { AstrologerProfileWrapper } from '@/styles/StyledComponents/AstrologerProfileWrapper';
import { Box, Button, Container, Typography } from '@mui/material';
import { Clock, Languages, MapPin, MoreVertical, Share2, Star, Users } from 'lucide-react';
import Image from 'next/image';
import * as React from 'react';

export interface IAstrologerProfileHeaderProps {
  name?: string;
  handle?: string;
  specialties?: string;
  location?: string;
  languages?: string;
  consultedHours?: string;
  profileVisitors?: string;
  rating?: number;
  ratingsCount?: string;
  followers?: string;
  repeatPercentage?: string;
  consultationsCount?: string;
  image?: string;
}

const AstrologerProfileHeader: React.FC<IAstrologerProfileHeaderProps> = ({
  name = 'Vishhal Singhaal',
  handle = 'vishhal_singhaal',
  specialties = 'Astrology, Numerology, Tarot',
  location = 'Delhi, India',
  languages = 'English, Hindi, Punjabi',
  consultedHours = '200 Hrs Consulted',
  profileVisitors = '500 Profile visitors',
  rating = 5.0,
  ratingsCount = '348 Ratings',
  followers = '1.5k',
  repeatPercentage = '92',
  consultationsCount = '500',
  image = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
}) => {
  return (
    <AstrologerProfileWrapper>
      <Container maxWidth='lg'>
        <Box className='profile-card-container'>
          {/* Banner Header Area */}
          <Box className='profile-banner-top'>
            <Box className='banner-header-controls'>
              <Box className='watch-live-pill'>
                <span className='live-dot' />
                <span>Watch Live</span>
              </Box>

              <button className='icon-action-btn' aria-label='Share'>
                <Share2 size={16} />
              </button>

              <button className='icon-action-btn' aria-label='More options'>
                <MoreVertical size={18} />
              </button>
            </Box>

            {/* Floating Stats Pill Bar */}
            <Box className='floating-stats-pill'>
              <Box className='stat-item'>
                <span className='num'>{followers}</span>
                <span className='label'>Followers</span>
              </Box>

              <Box className='stat-divider' />

              <Box className='stat-item'>
                <span className='num'>{repeatPercentage}</span>
                <span className='label'>Repeat</span>
              </Box>

              <Box className='stat-divider' />

              <Box className='stat-item'>
                <span className='num'>{consultationsCount}</span>
                <span className='label'>Consultations</span>
              </Box>
            </Box>
          </Box>

          {/* Lower Profile Body Area */}
          <Box className='profile-details-body'>
            {/* Overlapping Avatar Column */}
            <Box className='avatar-col'>
              <Box className='avatar-img-wrap'>
                <Image
                  src={image}
                  alt={name}
                  width={136}
                  height={136}
                  unoptimized
                />
                <Box className='rating-chip'>
                  <Star size={12} />
                  <span>{rating.toFixed(1)}</span>
                </Box>
              </Box>

              <Typography className='ratings-txt'>{ratingsCount}</Typography>
            </Box>

            {/* Main Info Column */}
            <Box className='info-col'>
              <Typography variant='h1' className='guide-title-name'>
                {name} <span className='handle'>({handle})</span>
              </Typography>

              <Typography className='specialties-text'>{specialties}</Typography>

              <Box className='meta-badges-grid'>
                <Box className='meta-item'>
                  <MapPin size={16} />
                  <span>{location}</span>
                </Box>

                <Box className='meta-item'>
                  <Languages size={16} />
                  <span>{languages}</span>
                </Box>

                <Box className='meta-item'>
                  <Clock size={16} />
                  <span>{consultedHours}</span>
                </Box>

                <Box className='meta-item'>
                  <Users size={16} />
                  <span>{profileVisitors}</span>
                </Box>
              </Box>

              <Box className='action-row'>
                <Button className='follow-btn'>Follow</Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </AstrologerProfileWrapper>
  );
};

export default AstrologerProfileHeader;
