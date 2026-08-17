'use client';
import { Box, styled } from '@mui/material';

export const GuideListWrapper = styled(Box)`
  background-color: #EFE1D6;
  padding: 40px 0 80px 0;
  min-height: 80vh;
  width: 100%;

  /* Top Control / Search / Filter Bar */
  .guide-list-header {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 32px;
    flex-wrap: wrap;

    .filter-btn {
      background-color: #FFFFFF;
      color: #1A1A1A;
      border: 1px solid #E5DCCF;
      border-radius: 12px;
      padding: 10px 20px;
      font-size: 14px;
      font-weight: 600;
      text-transform: none;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
      transition: all 0.25s ease;

      &:hover {
        border-color: #C1440E;
        color: #C1440E;
        background-color: #FAF3E8;
      }
    }

    .search-input-wrap {
      flex: 1;
      min-width: 260px;
      position: relative;
      display: flex;
      align-items: center;

      input {
        width: 100%;
        height: 44px;
        background-color: #FFFFFF;
        border: 1px solid #E5DCCF;
        border-radius: 22px;
        padding: 0 48px 0 20px;
        font-size: 14px;
        color: #1A1A1A;
        outline: none;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        transition: all 0.25s ease;

        &:focus {
          border-color: #C1440E;
          box-shadow: 0 0 0 3px rgba(193, 68, 14, 0.1);
        }

        &::placeholder {
          color: #B8A98C;
        }
      }

      .search-icon {
        position: absolute;
        right: 16px;
        color: #6B5D54;
        pointer-events: none;
      }
    }

    .category-pills-row {
      display: flex;
      align-items: center;
      gap: 10px;
      overflow-x: auto;
      padding-bottom: 4px;

      &::-webkit-scrollbar {
        display: none;
      }

      .cat-pill {
        background: #E4EFF9;
        color: #1B1F3B;
        border-radius: 12px;
        padding: 8px 18px;
        font-size: 13px;
        font-weight: 600;
        text-transform: none;
        display: flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
        border: 1px solid transparent;
        transition: all 0.25s ease;

        &.active,
        &:hover {
          background: #C1440E;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(193, 68, 14, 0.25);
        }
      }
    }
  }

  /* Guide Cards Container Box */
  .guide-cards-container {
    background-color: #FFFFFF;
    border-radius: 28px;
    padding: 32px;
    border: 1px solid #E5DCCF;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);

    @media (max-width: 600px) {
      padding: 16px;
    }
  }
`;
