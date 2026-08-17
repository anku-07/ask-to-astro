'use client';

import { FilterPopoverWrapper } from '@/styles/StyledComponents/FilterPopoverWrapper';
import { Box, Button, Popover, Slider, Typography } from '@mui/material';
import { Star } from 'lucide-react';
import * as React from 'react';

export interface IFilterPopoverProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
}

const FilterPopover: React.FC<IFilterPopoverProps> = ({
  anchorEl,
  open,
  onClose,
}) => {
  const [rating, setRating] = React.useState<[number, number]>([1.0, 4.8]);
  const [repeat, setRepeat] = React.useState<[number, number]>([100, 750]);
  const [price, setPrice] = React.useState<[number, number]>([500, 8000]);
  const [consultations, setConsultations] = React.useState<[number, number]>([100, 600]);

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
      PaperProps={{
        style: {
          borderRadius: 20,
          boxShadow: '0 12px 36px rgba(27, 31, 59, 0.15)',
          overflow: 'visible',
          marginTop: 8,
        },
      }}
    >
      <FilterPopoverWrapper>
        {/* Rating Section */}
        <Box className='filter-section'>
          <Typography className='section-label'>Rating</Typography>
          <Box className='badge-row'>
            <Box className='badge-pill'>
              <Star size={12} />
              <span>{rating[0].toFixed(1)}</span>
            </Box>
            <Box className='badge-pill'>
              <Star size={12} />
              <span>{rating[1].toFixed(1)}</span>
            </Box>
          </Box>
          <Slider
            className='custom-slider'
            value={rating}
            onChange={(_, val) => setRating(val as [number, number])}
            min={1.0}
            max={5.0}
            step={0.1}
          />
        </Box>

        {/* Repeat Section */}
        <Box className='filter-section'>
          <Typography className='section-label'>Repeat</Typography>
          <Box className='badge-row'>
            <Box className='badge-pill'>
              <span>{repeat[0]}</span>
            </Box>
            <Box className='badge-pill'>
              <span>{repeat[1]}+</span>
            </Box>
          </Box>
          <Slider
            className='custom-slider'
            value={repeat}
            onChange={(_, val) => setRepeat(val as [number, number])}
            min={0}
            max={1000}
            step={50}
          />
        </Box>

        {/* Price Section */}
        <Box className='filter-section'>
          <Typography className='section-label'>Price</Typography>
          <Box className='badge-row'>
            <Box className='badge-pill'>
              <span>₹ {price[0]}</span>
            </Box>
            <Box className='badge-pill'>
              <span>₹ {price[1] >= 10000 ? '10k +' : `${(price[1] / 1000).toFixed(0)}k +`}</span>
            </Box>
          </Box>
          <Slider
            className='custom-slider'
            value={price}
            onChange={(_, val) => setPrice(val as [number, number])}
            min={100}
            max={10000}
            step={100}
          />
        </Box>

        {/* Consultations Section */}
        <Box className='filter-section'>
          <Typography className='section-label'>Consultations</Typography>
          <Box className='badge-row'>
            <Box className='badge-pill'>
              <span>{consultations[0]}</span>
            </Box>
            <Box className='badge-pill'>
              <span>{consultations[1]}+</span>
            </Box>
          </Box>
          <Slider
            className='custom-slider'
            value={consultations}
            onChange={(_, val) => setConsultations(val as [number, number])}
            min={50}
            max={1000}
            step={25}
          />
        </Box>

        {/* Action Buttons */}
        <Box className='popover-actions'>
          <Button className='reset-btn' onClick={onClose}>
            Reset Filter
          </Button>
          <Button className='apply-btn' onClick={onClose}>
            Apply Filter
          </Button>
        </Box>
      </FilterPopoverWrapper>
    </Popover>
  );
};

export default FilterPopover;
