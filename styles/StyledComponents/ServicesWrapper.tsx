'use client';
import { Box, styled } from '@mui/material';

export const ServicesWrapper = styled(Box)`
  background-color: #FAF3E8;
  padding: 70px 0;
  width: 100%;
  position: relative;

  .services-container {
    position: relative;
    display: flex;
    align-items: center;
  }

  .nav-arrow {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background-color: #FFFFFF;
    color: #C1440E;
    box-shadow: 0 6px 20px rgba(193, 68, 14, 0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #E5DCCF;
    cursor: pointer;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 5;
    transition: all 0.25s ease-in-out;

    &:hover {
      background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
      color: #FFFFFF;
      border-color: transparent;
      box-shadow: 0 8px 24px rgba(193, 68, 14, 0.35);
      transform: translateY(-50%) scale(1.05);
    }

    &.prev-arrow {
      left: -24px;
      @media (max-width: 899px) {
        left: -12px;
      }
    }

    &.next-arrow {
      right: -24px;
      @media (max-width: 899px) {
        right: -12px;
      }
    }
  }

  .splide-slider-container {
    width: 100%;

    .splide__track {
      padding: 12px 4px 20px 4px;
      overflow: visible;
    }

    .splide__slide {
      display: flex;
      justify-content: center;
    }
  }
`;
