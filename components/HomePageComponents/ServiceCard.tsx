'use client';

import { ServiceCardWrapper } from '@/styles/StyledComponents/ServiceCardWrapper';
import { Box, Typography } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import * as React from 'react';

export interface IServiceCardProps {
  title: string;
  subtitle?: string;
  route: string;
  Icon: React.ComponentType;
}

const ServiceCard: React.FC<IServiceCardProps> = ({ title, subtitle, route, Icon }) => {
  return (
    <ServiceCardWrapper href={route}>
      <Box className='icon-wrapper'>
        <Icon />
      </Box>

      <Box className='card-content'>
        <Typography className='card-title'>{title}</Typography>
        {subtitle && <Typography className='card-subtitle'>{subtitle}</Typography>}
      </Box>

      <Box className='card-action-btn'>
        <span>Explore</span>
        <ArrowRight size={15} />
      </Box>
    </ServiceCardWrapper>
  );
};

export default ServiceCard;
