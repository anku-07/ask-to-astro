'use client';
import { Box, styled } from '@mui/material';

export const SubServicePackageCardWrapper = styled(Box)`
  background-color: #FFF6EE;
  border: 1px solid #E5DCCF;
  border-radius: 24px;
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
  transition: all 0.25s ease-in-out;

  &:hover {
    box-shadow: 0 12px 28px rgba(193, 68, 14, 0.12);
    border-color: #C1440E;
  }

  .card-top-header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .title-group {
      display: flex;
      align-items: center;
      gap: 6px;

      .package-title {
        font-size: 20px;
        font-weight: 700;
        color: #1A1A1A;
      }

      .info-icon {
        color: #C1440E;
        cursor: pointer;
      }
    }

    .rating-badge {
      background-color: #FFFFFF;
      border: 1px solid #E5DCCF;
      border-radius: 12px;
      padding: 3px 10px;
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 700;
      color: #1A1A1A;

      svg {
        fill: #D4AF37;
        color: #D4AF37;
      }

      .review-num {
        color: #6B5D54;
        font-weight: 500;
      }
    }
  }

  .channels-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;

    @media (max-width: 480px) {
      grid-template-columns: repeat(1, 1fr);
    }

    .channel-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 8px;

      .channel-top {
        display: flex;
        align-items: center;
        gap: 6px;

        .icon-bubble {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #E4EFF9;
          color: #C1440E;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .channel-name {
          font-size: 14px;
          font-weight: 600;
          color: #1A1A1A;
        }
      }

      .price-btn {
        width: 100%;
        background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
        color: #FFFFFF;
        border-radius: 10px;
        padding: 6px 12px;
        font-size: 13.5px;
        font-weight: 700;
        text-transform: none;
        box-shadow: 0 4px 10px rgba(193, 68, 14, 0.2);
        transition: all 0.2s ease;

        &:hover {
          background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
          transform: translateY(-1px);
        }
      }
    }
  }

  .duration-divider-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 4px;

    .dashed-line {
      flex: 1;
      height: 1px;
      border-bottom: 2px dashed #E5DCCF;
    }

    .duration-label {
      font-size: 13px;
      font-weight: 600;
      color: #6B5D54;
      white-space: nowrap;
    }
  }
`;
