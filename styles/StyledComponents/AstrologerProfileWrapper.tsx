'use client';
import { Box, styled } from '@mui/material';

export const AstrologerProfileWrapper = styled(Box)`
  background-color: #EFE1D6;
  padding: 40px 0 80px 0;
  width: 100%;

  .profile-card-container {
    background-color: #FFFFFF;
    border: 1px solid #E5DCCF;
    border-radius: 28px;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(27, 31, 59, 0.05);
    position: relative;

    /* Top Banner Header Area */
    .profile-banner-top {
      background: linear-gradient(180deg, #E4EFF9 0%, #EFF5FC 100%);
      padding: 24px 32px 60px 32px;
      position: relative;
      border-bottom: 1px solid #E5DCCF;

      &::before {
        content: '';
        position: absolute;
        inset: 0;
        background-image: radial-gradient(circle at 20% 30%, rgba(212, 175, 55, 0.08) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(193, 68, 14, 0.06) 0%, transparent 50%);
        pointer-events: none;
      }

      .banner-header-controls {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 12px;
        position: relative;
        z-index: 2;

        .watch-live-pill {
          background-color: #FFFFFF;
          border: 1.5px solid #10B981;
          color: #10B981;
          border-radius: 20px;
          padding: 4px 14px;
          font-size: 13px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 2px 8px rgba(16, 185, 129, 0.15);

          .live-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background-color: #10B981;
            box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.3);
          }
        }

        .icon-action-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.9);
          border: 1px solid #E5DCCF;
          color: #1A1A1A;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;

          &:hover {
            background-color: #FFFFFF;
            color: #C1440E;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          }
        }
      }

      .floating-stats-pill {
        position: absolute;
        bottom: -28px;
        right: 48px;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(8px);
        border: 1px solid #C3D8EC;
        border-radius: 32px;
        padding: 10px 36px;
        display: flex;
        align-items: center;
        gap: 32px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
        z-index: 3;

        @media (max-width: 900px) {
          position: relative;
          bottom: auto;
          right: auto;
          margin-top: 24px;
          align-self: center;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;

          .num {
            font-size: 18px;
            font-weight: 700;
            color: #C1440E;
          }

          .label {
            font-size: 13px;
            color: #6B5D54;
            font-weight: 500;
          }
        }

        .stat-divider {
          width: 1px;
          height: 28px;
          background-color: #C3D8EC;
        }
      }
    }

    /* Lower Profile Details Area */
    .profile-details-body {
      padding: 0 32px 36px 32px;
      display: flex;
      gap: 32px;
      position: relative;

      @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
      }

      /* Overlapping Avatar Column */
      .avatar-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: -64px;
        position: relative;
        z-index: 4;

        .avatar-img-wrap {
          position: relative;
          width: 136px;
          height: 136px;
          border-radius: 50%;
          margin-bottom: 8px;

          img {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            object-fit: cover;
            border: 4px solid #FFFFFF;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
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
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            white-space: nowrap;

            svg {
              fill: #D4AF37;
              color: #D4AF37;
            }
          }
        }

        .ratings-txt {
          font-size: 13px;
          color: #6B5D54;
          font-weight: 600;
          margin-top: 6px;
        }
      }

      /* Main Info Content */
      .info-col {
        flex: 1;
        padding-top: 24px;
        display: flex;
        flex-direction: column;

        .guide-title-name {
          font-size: 24px;
          font-weight: 700;
          color: #1A1A1A;
          margin-bottom: 4px;

          span.handle {
            font-weight: 500;
            color: #6B5D54;
            font-size: 20px;
            margin-left: 6px;
          }
        }

        .specialties-text {
          font-size: 16px;
          font-weight: 500;
          color: #6B5D54;
          margin-bottom: 16px;
        }

        .meta-badges-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 20px 32px;
          margin-bottom: 24px;

          .meta-item {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            font-weight: 500;
            color: #1A1A1A;

            svg {
              color: #C1440E;
            }
          }
        }

        .action-row {
          display: flex;
          justify-content: flex-end;

          @media (max-width: 768px) {
            justify-content: center;
          }

          .follow-btn {
            background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
            color: #FFFFFF;
            padding: 10px 48px;
            border-radius: 14px;
            font-size: 15px;
            font-weight: 700;
            text-transform: none;
            box-shadow: 0 6px 20px rgba(193, 68, 14, 0.25);
            transition: all 0.25s ease;

            &:hover {
              background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
              box-shadow: 0 8px 24px rgba(193, 68, 14, 0.35);
              transform: translateY(-2px);
            }
          }
        }
      }
    }
  }
`;
