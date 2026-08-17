'use client';
import { Box, styled } from '@mui/material';

export const FilterPopoverWrapper = styled(Box)`
  width: 340px;
  padding: 24px;
  background-color: #FFFFFF;
  border-radius: 20px;
  box-shadow: 0 12px 36px rgba(27, 31, 59, 0.15);
  display: flex;
  flex-direction: column;
  gap: 20px;

  .filter-section {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .section-label {
      font-size: 14px;
      font-weight: 600;
      color: #6B5D54;
    }

    .badge-row {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .badge-pill {
        background-color: #FFFFFF;
        border: 1px solid #E5DCCF;
        border-radius: 10px;
        padding: 4px 12px;
        font-size: 13px;
        font-weight: 600;
        color: #1A1A1A;
        display: flex;
        align-items: center;
        gap: 4px;

        svg {
          fill: #D4AF37;
          color: #D4AF37;
        }
      }
    }

    .custom-slider {
      color: #C1440E;
      height: 6px;
      padding: 10px 0;

      .MuiSlider-track {
        border: none;
        background: linear-gradient(90deg, #E9895F 0%, #C1440E 100%);
      }

      .MuiSlider-rail {
        opacity: 1;
        background-color: #FAF3E8;
        border: 1px solid #E5DCCF;
      }

      .MuiSlider-thumb {
        height: 18px;
        width: 18px;
        background-color: #FFFFFF;
        border: 3px solid #C1440E;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);

        &:focus,
        &:hover,
        &.Mui-active,
        &.Mui-focusVisible {
          box-shadow: 0 0 0 8px rgba(193, 68, 14, 0.16);
        }
      }
    }
  }

  .popover-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 8px;

    .reset-btn {
      flex: 1;
      border: 1px solid #E5DCCF;
      color: #6B5D54;
      border-radius: 10px;
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 600;
      text-transform: none;

      &:hover {
        border-color: #C1440E;
        color: #C1440E;
        background-color: #FAF3E8;
      }
    }

    .apply-btn {
      flex: 1;
      background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
      color: #FFFFFF;
      border-radius: 10px;
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 700;
      text-transform: none;
      box-shadow: 0 4px 12px rgba(193, 68, 14, 0.2);

      &:hover {
        background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
        box-shadow: 0 6px 16px rgba(193, 68, 14, 0.3);
      }
    }
  }
`;
