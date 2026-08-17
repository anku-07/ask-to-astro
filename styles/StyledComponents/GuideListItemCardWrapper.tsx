'use client';
import { Box, styled } from '@mui/material';

export const GuideListItemCardWrapper = styled(Box)`
  background-color: #FFFFFF;
  border: 1px solid #E5DCCF;
  border-radius: 20px;
  padding: 22px 24px;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 24px;
  transition: all 0.3s ease-in-out;
  box-shadow: 0 4px 20px rgba(27, 31, 59, 0.04);
  position: relative;
  width: 100%;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 32px rgba(193, 68, 14, 0.12);
    border-color: #C1440E;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
  }

  .left-avatar-sec {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 110px;

    .avatar-wrapper {
      position: relative;
      width: 100px;
      height: 100px;
      border-radius: 50%;
      overflow: visible;
      margin-bottom: 8px;

      .avatar-img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
        border: 3px solid #FAF3E8;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      }

      .rating-chip {
        position: absolute;
        bottom: -6px;
        left: 50%;
        transform: translateX(-50%);
        background: #FFFFFF;
        border: 1px solid #E5DCCF;
        padding: 2px 10px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        font-weight: 700;
        color: #1A1A1A;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        white-space: nowrap;

        svg {
          fill: #D4AF37;
          color: #D4AF37;
        }
      }
    }

    .ratings-count {
      font-size: 12px;
      color: #6B5D54;
      font-weight: 600;
      margin-top: 6px;
      text-align: center;
    }
  }

  .right-info-sec {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;

    .card-top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .guide-name {
        font-size: 20px;
        font-weight: 700;
        color: #1A1A1A;
      }

      .guide-location {
        font-size: 13px;
        font-weight: 600;
        color: #6B5D54;
        display: flex;
        align-items: center;
        gap: 4px;
        background-color: #FAF3E8;
        padding: 3px 10px;
        border-radius: 12px;
        border: 1px solid #E5DCCF;

        svg {
          color: #C1440E;
        }
      }
    }

    .specialties {
      font-size: 14px;
      color: #6B5D54;
      font-weight: 600;
    }

    .languages {
      font-size: 13px;
      color: #6B5D54;
      margin-bottom: 8px;
    }

    .card-bottom-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-top: 4px;

      @media (max-width: 480px) {
        flex-direction: column;
        align-items: flex-start;
        width: 100%;
      }

      .stats-pill-group {
        background-color: #FAF3E8;
        border: 1px solid #E5DCCF;
        border-radius: 14px;
        padding: 6px 16px;
        display: flex;
        align-items: center;
        gap: 16px;

        .stat-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;

          .val {
            font-size: 13px;
            font-weight: 700;
            color: #C1440E;
          }

          .lbl {
            font-size: 10px;
            color: #6B5D54;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.2px;
          }
        }

        .stat-divider {
          width: 1px;
          height: 20px;
          background-color: #E5DCCF;
        }
      }

      .book-now-btn {
        background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
        color: #FFFFFF;
        padding: 8px 24px;
        border-radius: 10px;
        font-size: 14px;
        font-weight: 700;
        text-transform: none;
        box-shadow: 0 4px 12px rgba(193, 68, 14, 0.2);
        white-space: nowrap;
        transition: all 0.25s ease;

        &:hover {
          background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
          box-shadow: 0 6px 18px rgba(193, 68, 14, 0.3);
          transform: translateY(-1px);
        }
      }
    }
  }
`;
