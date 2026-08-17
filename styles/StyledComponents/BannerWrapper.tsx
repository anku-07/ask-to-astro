'use client';
import { Box, styled } from '@mui/material';

export const BannerWrapper = styled(Box)`
  background: linear-gradient(135deg, #FAF3E8 0%, #F5EDE4 50%, #EFE4D6 100%);
  padding: 60px 0 80px 0;
  position: relative;
  overflow: hidden;
  width: 100%;

  /* Decorative Background Glows */
  &::before {
    content: '';
    position: absolute;
    top: -100px;
    right: -100px;
    width: 450px;
    height: 450px;
    background: radial-gradient(circle, rgba(193, 68, 14, 0.15) 0%, rgba(250, 243, 232, 0) 70%);
    border-radius: 50%;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -80px;
    left: -80px;
    width: 380px;
    height: 380px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.2) 0%, rgba(250, 243, 232, 0) 70%);
    border-radius: 50%;
    pointer-events: none;
  }

  .banner-container {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;

    @media (max-width: 899px) {
      flex-direction: column;
      text-align: center;
    }
  }

  .banner-content {
    flex: 1;
    max-width: 600px;

    .top-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: #FFFFFF;
      backdrop-filter: blur(8px);
      border: 1px solid #D4AF37;
      color: #8A2E0A;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 20px;
      box-shadow: 0 4px 12px rgba(212, 175, 55, 0.2);

      svg {
        color: #D4AF37;
      }
    }

    h1 {
      font-size: 48px;
      font-weight: 700;
      line-height: 1.15;
      color: #1A1A1A;
      margin-bottom: 18px;

      span.highlight {
        color: #C1440E;
        background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      @media (max-width: 899px) {
        font-size: 32px;
      }
    }

    .subtitle {
      font-size: 16px;
      line-height: 1.6;
      color: #6B5D54;
      margin-bottom: 32px;
    }

    .cta-group {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 40px;

      @media (max-width: 899px) {
        justify-content: center;
        flex-wrap: wrap;
      }

      .btn-primary {
        background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
        color: #FFFFFF;
        padding: 12px 28px;
        border-radius: 12px;
        font-size: 15px;
        font-weight: 600;
        text-transform: none;
        box-shadow: 0 6px 20px rgba(193, 68, 14, 0.35);
        display: inline-flex;
        align-items: center;
        gap: 8px;
        transition: all 0.25s ease-in-out;

        &:hover {
          background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(193, 68, 14, 0.45);
        }
      }

      .btn-secondary {
        border: 2px solid #C1440E;
        color: #C1440E;
        background: #FFFFFF;
        padding: 10px 24px;
        border-radius: 12px;
        font-size: 15px;
        font-weight: 600;
        text-transform: none;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        transition: all 0.25s ease-in-out;

        &:hover {
          background: #FAF3E8;
          transform: translateY(-2px);
        }
      }
    }

    .stats-row {
      display: flex;
      align-items: center;
      gap: 24px;

      @media (max-width: 899px) {
        justify-content: center;
        flex-wrap: wrap;
      }

      .stat-item {
        display: flex;
        align-items: center;
        gap: 8px;

        .stat-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #D4AF37;
          border: 1px solid #E5DCCF;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .stat-info {
          .number {
            font-size: 16px;
            font-weight: 700;
            color: #1A1A1A;
            line-height: 1.1;
          }
          .label {
            font-size: 12px;
            color: #6B5D54;
          }
        }
      }
    }
  }

  .banner-visual {
    flex: 1;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;

    .hero-card {
      background: #FFFFFF;
      border: 1px solid #E5DCCF;
      border-radius: 24px;
      padding: 28px;
      width: 100%;
      max-width: 440px;
      box-shadow: 0 16px 40px rgba(27, 31, 59, 0.08);
      position: relative;

      .zodiac-wheel-decor {
        width: 100%;
        height: 180px;
        background: linear-gradient(135deg, #1B1F3B 0%, #2E3564 100%);
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        margin-bottom: 20px;

        .wheel-svg {
          width: 140px;
          height: 140px;
          animation: spinWheel 60s linear infinite;
        }

        @keyframes spinWheel {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .wheel-overlay-text {
          position: absolute;
          text-align: center;
          color: #F5EDE4;

          .badge-txt {
            font-size: 11px;
            letter-spacing: 1px;
            text-transform: uppercase;
            color: #D4AF37;
          }
          .title-txt {
            font-size: 18px;
            font-weight: 700;
            margin-top: 2px;
            color: #F5EDE4;
          }
        }
      }

      .astrologer-card-inner {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px;
        background: #FAF3E8;
        border-radius: 14px;
        border: 1px solid #E5DCCF;

        .avatar-box {
          position: relative;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #C1440E 0%, #E9895F 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          font-weight: 700;
          font-size: 20px;

          .online-dot {
            position: absolute;
            bottom: 2px;
            right: 2px;
            width: 12px;
            height: 12px;
            background-color: #22C55E;
            border: 2px solid #FFFFFF;
            border-radius: 50%;
          }
        }

        .astro-details {
          flex: 1;

          .astro-name {
            font-size: 15px;
            font-weight: 700;
            color: #1A1A1A;
          }

          .astro-spec {
            font-size: 12px;
            color: #6B5D54;
          }

          .rating-bar {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 12px;
            font-weight: 600;
            color: #C1440E;
            margin-top: 2px;

            svg {
              fill: #D4AF37;
              color: #D4AF37;
            }
          }
        }

        .connect-btn {
          background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
          color: #FFFFFF;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: none;

          &:hover {
            background-color: #8A2E0A;
          }
        }
      }

      .floating-pill {
        position: absolute;
        background: #FFFFFF;
        border: 1px solid #E5DCCF;
        padding: 8px 14px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
        color: #1A1A1A;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        display: flex;
        align-items: center;
        gap: 6px;
        z-index: 2;

        &.pill-1 {
          top: -16px;
          left: -20px;

          @media (max-width: 599px) {
            left: 0;
          }
        }

        &.pill-2 {
          bottom: -16px;
          right: -20px;

          @media (max-width: 599px) {
            right: 0;
          }
        }
      }
    }
  }
`;
