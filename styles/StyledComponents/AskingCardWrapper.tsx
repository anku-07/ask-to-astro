'use client';
import { Box, styled } from '@mui/material';

export const AskingCardWrapper = styled(Box)`
  background: linear-gradient(135deg, #FFF6E5 0%, #FDEED6 100%);
  border: 1px solid rgba(212, 175, 55, 0.35);
  border-radius: 16px;
  padding: 16px 20px;
  transition: all 0.25s ease-in-out;
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.08);
  cursor: pointer;

  &:hover {
    transform: translateY(-2px);
    border-color: #C1440E;
    box-shadow: 0 8px 20px rgba(193, 68, 14, 0.15);
  }

  .question-text {
    font-size: 15px;
    font-weight: 600;
    color: #1A1A1A;
    margin-bottom: 10px;
    line-height: 1.4;
  }

  .question-meta {
    display: flex;
    align-items: center;
    gap: 20px;

    .meta-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 500;
      color: #6B5D54;

      .icon-badge {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        border: 1px solid #D4AF37;
        color: #C1440E;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 11px;
        font-weight: 700;
        background: #FFFFFF;
      }
    }
  }
`;
