'use client';
import { Box, styled } from '@mui/material';

export const ReviewsWrapper = styled(Box)`
  background-color: #FAF3E8;
  padding: 60px 0 80px 0;
  width: 100%;

  .reviews-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 36px;

    .section-title {
      font-size: 36px;
      font-weight: 700;
      color: #1A1A1A;
      margin: 0;

      span.highlight {
        color: #C1440E;
      }
    }

    .see-all-btn {
      background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
      color: #FFFFFF;
      padding: 8px 24px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      text-transform: none;
      box-shadow: none;
      transition: all 0.25s ease;

      &:hover {
        background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
        box-shadow: 0 4px 12px rgba(193, 68, 14, 0.25);
      }
    }
  }

  .splide-reviews-container {
    width: 100%;

    .splide__track {
      padding: 12px 4px 20px 4px;
      overflow: visible;
    }

    .splide__slide {
      height: auto;
    }

    .splide__pagination {
      bottom: -32px;

      .splide__pagination__page {
        background: #E5DCCF;
        opacity: 0.8;
        transition: all 0.25s ease;

        &.is-active {
          background: #C1440E;
          transform: scale(1.3);
          opacity: 1;
        }
      }
    }
  }
`;
