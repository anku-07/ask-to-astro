'use client';

import { ServiceGridItemCardWrapper } from '@/styles/StyledComponents/ServiceGridItemCardWrapper';
import { Box, Typography } from '@mui/material';
import * as React from 'react';

export interface IServiceGridItemCardProps {
  id: string;
  title: string;
  route: string;
  Icon: React.ComponentType;
}

const ServiceGridItemCard: React.FC<IServiceGridItemCardProps> = ({
  title,
  route,
  Icon,
}) => {
  return (
    <ServiceGridItemCardWrapper href={route}>
      <Box className='icon-wrapper'>
        <Icon />
      </Box>

      <Typography className='service-card-title'>{title}</Typography>
    </ServiceGridItemCardWrapper>
  );
};

export default ServiceGridItemCard;
