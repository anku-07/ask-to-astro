'use client';

import { Box, Button } from '@mui/material';
import { Compass, Hash, Layers, Search, SlidersHorizontal, UserCheck } from 'lucide-react';
import * as React from 'react';
import FilterPopover from './FilterPopover';

const categories = [
  { id: 'followed', label: 'Followed', icon: UserCheck },
  { id: 'astrology', label: 'Astrology', icon: Compass },
  { id: 'vastu', label: 'Vastu', icon: Layers },
  { id: 'numerology', label: 'Numerology', icon: Hash },
];

const GuideListHeaderFilter = () => {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);

  const handleFilterClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <Box className='guide-list-header'>
      {/* Filter Button */}
      <Button className='filter-btn' onClick={handleFilterClick}>
        <SlidersHorizontal size={18} />
        <span>Filter</span>
      </Button>

      {/* Filter Popover Component */}
      <FilterPopover
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      />

      {/* Search Bar Input */}
      <Box className='search-input-wrap'>
        <input type='text' placeholder='Search..' />
        <Search size={18} className='search-icon' />
      </Box>

      {/* Category Pills */}
      <Box className='category-pills-row'>
        {categories.map((cat, idx) => {
          const IconComponent = cat.icon;
          return (
            <Button key={`cat_${cat.id}`} className={`cat-pill ${idx === 0 ? 'active' : ''}`}>
              <IconComponent size={14} />
              <span>{cat.label}</span>
            </Button>
          );
        })}
      </Box>
    </Box>
  );
};

export default GuideListHeaderFilter;
