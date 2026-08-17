'use client';
import { Box, styled } from '@mui/material';

export const ServiceDetailSectionWrapper = styled(Box)`
  background-color: #EFE1D6;
  padding: 0 0 80px 0;
  width: 100%;

  .detail-card-box {
    background-color: #FFFFFF;
    border: 1px solid #E5DCCF;
    border-radius: 28px;
    padding: 36px 40px 48px 40px;
    box-shadow: 0 10px 30px rgba(27, 31, 59, 0.05);

    @media (max-width: 600px) {
      padding: 24px 16px;
    }

    .detail-heading {
      font-size: 24px;
      font-weight: 700;
      color: #1A1A1A;
      margin-bottom: 12px;
    }

    .detail-desc {
      font-size: 14.5px;
      line-height: 1.65;
      color: #6B5D54;
      margin-bottom: 32px;
    }
  }
`;
