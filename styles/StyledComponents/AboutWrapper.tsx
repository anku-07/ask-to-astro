'use client';
import { Box, styled } from '@mui/material';

export const AboutWrapper = styled(Box)`
  background-color: #EFE1D6;
  padding: 0 0 80px 0;
  width: 100%;

  .about-card-box {
    background-color: #FFFFFF;
    border: 1px solid #E5DCCF;
    border-radius: 28px;
    padding: 36px 40px 48px 40px;
    box-shadow: 0 10px 30px rgba(27, 31, 59, 0.05);

    @media (max-width: 600px) {
      padding: 24px 16px;
    }

    .about-title {
      font-size: 26px;
      font-weight: 700;
      color: #C1440E;
      text-align: center;
      margin-bottom: 20px;
    }

    .about-title-divider {
      width: 100%;
      height: 1px;
      background-color: #E5DCCF;
      margin-bottom: 32px;
    }

    .sub-heading {
      font-size: 18px;
      font-weight: 700;
      color: #1A1A1A;
      margin: 24px 0 12px 0;

      &:first-of-type {
        margin-top: 0;
      }
    }

    .biography-text {
      font-size: 14.5px;
      line-height: 1.65;
      color: #6B5D54;
      margin-bottom: 16px;

      &:last-of-type {
        margin-bottom: 28px;
      }
    }

    .key-value-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 32px;

      .kv-item {
        font-size: 15px;
        color: #6B5D54;

        strong {
          color: #1A1A1A;
          font-weight: 700;
          margin-right: 6px;
        }
      }
    }

    .gallery-row {
      display: flex;
      align-items: center;
      gap: 16px;
      overflow-x: auto;
      padding-bottom: 12px;
      margin-bottom: 28px;

      &::-webkit-scrollbar {
        height: 6px;
      }

      &::-webkit-scrollbar-thumb {
        background-color: #E5DCCF;
        border-radius: 4px;
      }

      .felicitation-thumb {
        width: 100px;
        height: 110px;
        border-radius: 12px;
        object-fit: cover;
        flex-shrink: 0;
        border: 1px solid #E5DCCF;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        transition: transform 0.25s ease;

        &:hover {
          transform: scale(1.04);
        }
      }

      .certificate-thumb {
        width: 150px;
        height: 100px;
        border-radius: 10px;
        object-fit: cover;
        flex-shrink: 0;
        border: 1px solid #E5DCCF;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        transition: transform 0.25s ease;

        &:hover {
          transform: scale(1.04);
        }
      }
    }
  }
`;
