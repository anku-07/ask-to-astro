'use client';

import { GuideListItemCardWrapper } from '@/styles/StyledComponents/GuideListItemCardWrapper';
import { Box, Button, Typography } from '@mui/material';
import { MapPin, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import * as React from 'react';

export interface IGuideListItemCardProps {
  id: string;
  name: string;
  specialties: string;
  languages: string;
  location: string;
  rating: number;
  ratingsCount: string;
  followers: string;
  repeatPercentage: string;
  consultationsCount: string;
  image: string;
}

const GuideListItemCard: React.FC<IGuideListItemCardProps> = ({
  id,
  name,
  specialties,
  languages,
  location,
  rating,
  ratingsCount,
  followers,
  repeatPercentage,
  consultationsCount,
  image,
}) => {
  return (
    <GuideListItemCardWrapper>
      {/* Left Avatar Section */}
      <Box className='left-avatar-sec'>
        <Box className='avatar-wrapper'>
          <Image
            src={image}
            alt={name}
            width={104}
            height={104}
            className='avatar-img'
            unoptimized
          />
          <Box className='rating-chip'>
            <Star size={12} />
            <span>{rating.toFixed(1)}</span>
          </Box>
        </Box>

        <Typography className='ratings-count'>{ratingsCount}</Typography>
      </Box>

      {/* Right Details Section */}
      <Box className='right-info-sec'>
        <Box className='card-top-row'>
          <Typography className='guide-name'>{name}</Typography>
          <Typography className='guide-location'>
            <MapPin size={14} />
            {location}
          </Typography>
        </Box>

        <Typography className='specialties'>{specialties}</Typography>
        <Typography className='languages'>{languages}</Typography>

        <Box className='card-bottom-actions'>
          <Box className='stats-pill-group'>
            <Box className='stat-col'>
              <span className='val'>{followers}</span>
              <span className='lbl'>Followers</span>
            </Box>

            <Box className='stat-divider' />

            <Box className='stat-col'>
              <span className='val'>{repeatPercentage}</span>
              <span className='lbl'>Repeat</span>
            </Box>

            <Box className='stat-divider' />

            <Box className='stat-col'>
              <span className='val'>{consultationsCount}</span>
              <span className='lbl'>Consultations</span>
            </Box>
          </Box>

          <Button
            component={Link}
            href={`/guides/${id}`}
            className='book-now-btn'
          >
            Book Now
          </Button>
        </Box>
      </Box>
    </GuideListItemCardWrapper>
  );
};

export default GuideListItemCard;
