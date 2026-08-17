'use client';
import { Box, styled } from '@mui/material';

export const ServicesGridWrapper = styled(Box)`
  background-color: #EFE1D6;
  padding: 0 0 80px 0;
  width: 100%;

  .services-card-box {
    background-color: #FFFFFF;
    border: 1px solid #E5DCCF;
    border-radius: 28px;
    padding: 32px 40px 48px 40px;
    box-shadow: 0 10px 30px rgba(27, 31, 59, 0.05);

    @media (max-width: 600px) {
      padding: 24px 16px;
    }

    .services-title {
      font-size: 26px;
      font-weight: 700;
      color: #C1440E;
      text-align: center;
      margin-bottom: 20px;
    }

    .services-title-divider {
      width: 100%;
      height: 1px;
      background-color: #E5DCCF;
      margin-bottom: 36px;
    }
  }
`;
