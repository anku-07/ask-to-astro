'use client';

import { SpecialServiceCardWrapper } from '@/styles/StyledComponents/SpecialServiceCardWrapper';
import { Box, Typography } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import * as React from 'react';

export interface ISpecialServiceCardProps {
  id: string;
  title: string;
  subtitle?: string;
  route: string;
  bgColor: string;
  Icon: React.ComponentType;
}

const SpecialServiceCard: React.FC<ISpecialServiceCardProps> = ({
  title,
  route,
  bgColor,
  Icon,
}) => {
  return (
    <SpecialServiceCardWrapper href={route} style={{ backgroundColor: bgColor }}>
      <Box className='icon-wrapper'>
        <Icon />
      </Box>

      <Box className='card-bottom'>
        <Typography className='card-title'>{title}</Typography>
      </Box>

      <Box className='card-arrow-btn'>
        <ArrowRight size={18} />
      </Box>
    </SpecialServiceCardWrapper>
  );
};

export default SpecialServiceCard;
