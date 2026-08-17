'use client';
import { Box, styled } from '@mui/material';

export const AssurancesWrapper = styled(Box)`
  background-color: #FAF3E8;
  padding: 80px 0;
  width: 100%;

  /* Left Column - Assurances */
  .assurances-content {
    .section-title {
      font-size: 36px;
      font-weight: 700;
      color: #1A1A1A;
      margin-bottom: 40px;

      span.highlight {
        color: #C1440E;
      }
    }

    .assurances-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;

      @media (max-width: 600px) {
        grid-template-columns: repeat(2, 1fr);
        gap: 24px;
      }

      .assurance-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;

        .icon-circle {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FFF6E5 0%, #FDEED6 100%);
          border: 2px solid #D4AF37;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
          box-shadow: 0 6px 16px rgba(212, 175, 55, 0.2);
          transition: transform 0.3s ease;

          svg {
            color: #C1440E;
          }
        }

        &:hover .icon-circle {
          transform: translateY(-4px) scale(1.05);
        }

        .item-label {
          font-size: 15px;
          font-weight: 700;
          color: #1A1A1A;
          line-height: 1.3;
        }
      }
    }
  }

  /* Right Column - Suggestion Form Box */
  .suggestion-box {
    background-color: #FFFFFF;
    border: 1px solid #E5DCCF;
    border-radius: 28px;
    padding: 36px 32px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 140px;
      height: 140px;
      background: radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%);
      pointer-events: none;
    }

    .form-title {
      font-size: 22px;
      font-weight: 700;
      color: #1A1A1A;
      text-align: center;
      margin-bottom: 24px;
    }

    .suggestion-textarea {
      width: 100%;
      min-height: 120px;
      border: 1px solid #E5DCCF;
      border-radius: 16px;
      padding: 16px;
      font-size: 15px;
      font-family: inherit;
      color: #1A1A1A;
      background-color: #FAF3E8;
      outline: none;
      resize: vertical;
      transition: all 0.25s ease;
      margin-bottom: 20px;

      &:focus {
        border-color: #C1440E;
        background-color: #FFFFFF;
        box-shadow: 0 0 0 3px rgba(193, 68, 14, 0.1);
      }

      &::placeholder {
        color: #B8A98C;
      }
    }

    .submit-btn-wrap {
      display: flex;
      justify-content: center;

      .submit-btn {
        background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
        color: #FFFFFF;
        padding: 10px 48px;
        border-radius: 12px;
        font-size: 15px;
        font-weight: 600;
        text-transform: none;
        box-shadow: 0 6px 20px rgba(193, 68, 14, 0.25);
        transition: all 0.25s ease;

        &:hover {
          background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(193, 68, 14, 0.35);
        }
      }
    }
  }
`;
