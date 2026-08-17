'use client';

import { SubServicePackageCardWrapper } from '@/styles/StyledComponents/SubServicePackageCardWrapper';
import { Box, Button, Typography } from '@mui/material';
import { Info, MessageSquare, Phone, Star, Video } from 'lucide-react';
import { useRouter } from 'next/navigation';
import * as React from 'react';

export interface ISubServicePackageCardProps {
  id: string;
  title: string;
  rating: number;
  reviewsCount: number;
  duration: string;
  chatPrice: string;
  callPrice: string;
  videoPrice: string;
}

const SubServicePackageCard: React.FC<ISubServicePackageCardProps> = ({
  title,
  rating,
  reviewsCount,
  duration,
  chatPrice,
  callPrice,
  videoPrice,
}) => {
  const router = useRouter();

  return (
    <SubServicePackageCardWrapper>
      {/* Top Header Row */}
      <Box className='card-top-header'>
        <Box className='title-group'>
          <Typography className='package-title'>{title}</Typography>
          <Info size={16} className='info-icon' />
        </Box>

        <Box className='rating-badge'>
          <Star size={12} />
          <span>
            {rating.toFixed(1)}
            <span className='review-num'>({reviewsCount})</span>
          </span>
        </Box>
      </Box>

      {/* Consultation Channels Row */}
      <Box className='channels-row'>
        {/* Chat Option */}
        <Box className='channel-item'>
          <Box className='channel-top'>
            <Box className='icon-bubble'>
              <MessageSquare size={16} />
            </Box>
            <Typography className='channel-name'>Chat</Typography>
          </Box>
          <Button className='price-btn' onClick={() => router.push('/purcase-service')}>
            {chatPrice}
          </Button>
        </Box>

        {/* Call Option */}
        <Box className='channel-item'>
          <Box className='channel-top'>
            <Box className='icon-bubble'>
              <Phone size={16} />
            </Box>
            <Typography className='channel-name'>Call</Typography>
          </Box>
          <Button className='price-btn' onClick={() => router.push('/purcase-service')}>
            {callPrice}
          </Button>
        </Box>

        {/* Video Call Option */}
        <Box className='channel-item'>
          <Box className='channel-top'>
            <Box className='icon-bubble'>
              <Video size={16} />
            </Box>
            <Typography className='channel-name'>Video Call</Typography>
          </Box>
          <Button className='price-btn' onClick={() => router.push('/purcase-service')}>
            {videoPrice}
          </Button>
        </Box>
      </Box>

      {/* Bottom Duration Divider Row */}
      <Box className='duration-divider-row'>
        <Box className='dashed-line' />
        <Typography className='duration-label'>{duration}</Typography>
        <Box className='dashed-line' />
      </Box>
    </SubServicePackageCardWrapper>
  );
};

export default SubServicePackageCard;
