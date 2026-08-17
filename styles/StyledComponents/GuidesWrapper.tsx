'use client';
import { Box, styled } from '@mui/material';

export const GuidesWrapper = styled(Box)`
  background-color: #EFE1D6;
  padding: 60px 0 80px 0;
  width: 100%;

  .guides-top-bar {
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
`;
