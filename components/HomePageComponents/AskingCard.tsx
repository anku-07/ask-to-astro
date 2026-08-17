'use client';

import { AskingCardWrapper } from '@/styles/StyledComponents/AskingCardWrapper';
import { Box, Typography } from '@mui/material';
import { Eye } from 'lucide-react';
import * as React from 'react';

export interface IAskingCardProps {
  id: string;
  question: string;
  answersCount: number;
  viewsCount: number;
}

const AskingCard: React.FC<IAskingCardProps> = ({
  question,
  answersCount,
  viewsCount,
}) => {
  return (
    <AskingCardWrapper>
      <Typography className='question-text'>{question}</Typography>

      <Box className='question-meta'>
        <Box className='meta-item'>
          <span className='icon-badge'>A</span>
          <span>{answersCount}</span>
        </Box>

        <Box className='meta-item'>
          <Eye size={16} color='#C1440E' />
          <span>{viewsCount}</span>
        </Box>
      </Box>
    </AskingCardWrapper>
  );
};

export default AskingCard;
