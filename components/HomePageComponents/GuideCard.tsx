'use client';

import { GuideCardWrapper } from '@/styles/StyledComponents/GuideCardWrapper';
import { Box, Typography } from '@mui/material';
import { Star } from 'lucide-react';
import Image from 'next/image';
import * as React from 'react';

export interface IGuideCardProps {
  id: string;
  name: string;
  specialties: string;
  experience: string;
  location: string;
  rating: number;
  image: string;
}

const GuideCard: React.FC<IGuideCardProps> = ({
  id,
  name,
  specialties,
  experience,
  location,
  rating,
  image,
}) => {
  return (
    <GuideCardWrapper href={`/guides/${id}`}>
      <Box className='guide-image-wrap'>
        <Box className='guide-image'>
          <Image
            src={image}
            alt={name}
            width={300}
            height={220}
            unoptimized
          />
        </Box>
        <Box className='rating-badge'>
          <Star size={12} />
          <span>{rating.toFixed(1)}</span>
        </Box>
      </Box>

      <Box className='guide-info'>
        <Typography className='guide-name'>{name}</Typography>
        <Typography className='guide-specialties'>{specialties}</Typography>

        <Box className='guide-bottom-row'>
          <Typography className='experience'>{experience}</Typography>
          <Typography className='location'>{location}</Typography>
        </Box>
      </Box>
    </GuideCardWrapper>
  );
};

export default GuideCard;
