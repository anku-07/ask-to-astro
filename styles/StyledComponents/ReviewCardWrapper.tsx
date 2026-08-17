'use client';
import { Box, styled } from '@mui/material';

export const ReviewCardWrapper = styled(Box)`
  background: linear-gradient(145deg, #FAF3E8 0%, #F5EDE4 100%);
  border: 1px solid #E5DCCF;
  border-radius: 24px;
  padding: 28px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.04);
  transition: all 0.3s ease-in-out;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  min-height: 220px;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 32px rgba(193, 68, 14, 0.12);
    border-color: #C1440E;
  }

  .review-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;

    .user-info-group {
      display: flex;
      align-items: center;
      gap: 16px;

      .user-avatar {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        overflow: hidden;
        border: 2px solid #D4AF37;
        background-color: #FFFFFF;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .user-meta {
        .user-name {
          font-size: 18px;
          font-weight: 700;
          color: #1A1A1A;
          margin-bottom: 2px;
        }

        .rating-stars {
          display: flex;
          align-items: center;
          gap: 2px;
          color: #D4AF37;

          svg {
            fill: #D4AF37;
            color: #D4AF37;
          }
        }
      }
    }

    .quote-icon {
      font-size: 64px;
      line-height: 0.8;
      font-family: Georgia, serif;
      color: rgba(193, 68, 14, 0.15);
      user-select: none;
    }
  }

  .divider-line {
    position: relative;
    width: 100%;
    height: 1px;
    background-color: #E5DCCF;
    margin: 12px 0 16px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;

    &::before,
    &::after {
      content: '◆';
      font-size: 8px;
      color: #D4AF37;
      position: absolute;
      top: -5px;
    }

    &::before {
      left: 10px;
    }

    &::after {
      right: 10px;
    }
  }

  .review-comment {
    font-size: 14px;
    line-height: 1.6;
    color: #1A1A1A;
    margin-bottom: 16px;
    flex: 1;

    .see-more {
      font-weight: 700;
      color: #C1440E;
      cursor: pointer;
      margin-left: 4px;
    }
  }

  .review-date {
    font-size: 12px;
    font-weight: 500;
    color: #6B5D54;
    text-align: right;
  }
`;
