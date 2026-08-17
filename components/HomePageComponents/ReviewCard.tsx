'use client';

import { ReviewCardWrapper } from '@/styles/StyledComponents/ReviewCardWrapper';
import { Box, Typography } from '@mui/material';
import { Star } from 'lucide-react';
import Image from 'next/image';
import * as React from 'react';

export interface IReviewCardProps {
  id: string;
  userName: string;
  userImage: string;
  rating: number;
  date: string;
  comment: string;
}

const ReviewCard: React.FC<IReviewCardProps> = ({
  userName,
  userImage,
  rating,
  date,
  comment,
}) => {
  return (
    <ReviewCardWrapper>
      <Box className='review-header'>
        <Box className='user-info-group'>
          <Box className='user-avatar'>
            <Image
              src={userImage}
              alt={userName}
              width={60}
              height={60}
              unoptimized
            />
          </Box>
          <Box className='user-meta'>
            <Typography className='user-name'>{userName}</Typography>
            <Box className='rating-stars'>
              {Array.from({ length: rating }).map((_, index) => (
                <Star key={`star_${index}`} size={14} />
              ))}
            </Box>
          </Box>
        </Box>

        <Typography className='quote-icon'>“</Typography>
      </Box>

      <Box className='divider-line' />

      <Typography className='review-comment'>
        {comment} <span className='see-more'>See more...</span>
      </Typography>

      <Typography className='review-date'>{date}</Typography>
    </ReviewCardWrapper>
  );
};

export default ReviewCard;
