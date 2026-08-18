'use client';
import { dmSans } from '@/mui-theme/_muiTheme';
import { styled } from '@mui/material';
import Box from '@mui/material/Box';

export const FooterWrap = styled(Box)`
  background-color: #1b1f3b;
  color: #f5ede4;
  padding: 60px 0 0 0;
  width: 100%;
  border-top: 1px solid #2e3564;

  .ftrLogo {
    display: flex;
    align-items: center;
    img {
      max-width: 50px;
      object-fit: contain;
    }

    span {
      font-size: 20px;
      font-weight: 700;
      font-family: ${dmSans.style.fontFamily};
      color: #d4af37;
      margin-left: 10px;
    }
  }

  .ftr-wrapper {
    display: flex;
    justify-content: space-between;
    gap: 40px;

    @media (max-width: 899px) {
      flex-direction: column;
      gap: 30px;
    }
  }

  .ftr-col {
    display: flex;
    flex-direction: column;

    &.left-col {
      width: 35%;
      @media (max-width: 899px) {
        width: 100%;
      }
    }

    &.mid-col {
      width: 25%;
      @media (max-width: 899px) {
        width: 100%;
      }
    }

    &.right-col {
      width: 35%;
      @media (max-width: 899px) {
        width: 100%;
      }
    }

    .section-title {
      font-size: 16px;
      font-weight: 600;
      color: #d4af37;
      margin-bottom: 12px;
      font-family: inherit;
    }

    .address-text {
      font-size: 14px;
      line-height: 1.5;
      color: #f5ede4;
      margin: 16px 0 24px 0;
    }

    .email-label {
      font-size: 13px;
      color: #b8a98c;
      margin-bottom: 2px;
    }

    .email-val {
      font-size: 18px;
      font-weight: 600;
      color: #f5ede4;
      margin-bottom: 24px;
    }

    .btn-group {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;

      .join-btn {
        border: 1.5px solid #d4af37;
        color: #d4af37;
        border-radius: 24px;
        padding: 6px 20px;
        font-size: 13px;
        font-weight: 500;
        text-transform: none;
        background-color: transparent;
        transition: all 0.2s ease-in-out;

        &:hover {
          background-color: #d4af37;
          color: #1b1f3b;
        }
      }
    }

    .quick-links {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 0;

      a {
        font-size: 14px;
        font-weight: 500;
        color: #f5ede4;
        text-decoration: none;
        transition: color 0.2s ease-in-out;

        &:hover {
          color: #d4af37;
        }
      }
    }

    .store-buttons {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;

      .app-btn {
        background: linear-gradient(135deg, #c1440e 0%, #8a2e0a 100%);
        color: #ffffff;
        border-radius: 8px;
        padding: 5px 12px;
        text-transform: none;
        display: flex;
        align-items: center;
        gap: 8px;
        box-shadow: none;
        height: 38px;
        text-decoration: none;
        transition: all 0.2s ease;

        &:hover {
          background: linear-gradient(135deg, #8a2e0a 0%, #6e2205 100%);
        }

        .btn-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          line-height: 1.1;

          .small-text {
            font-size: 8px;
            font-weight: 400;
            opacity: 0.9;
            letter-spacing: 0.2px;
          }

          .big-text {
            font-size: 11px;
            font-weight: 600;
            white-space: nowrap;
          }
        }
      }
    }

    .social-links {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 24px;

      .social-icon {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1px solid #d4af37;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #d4af37;
        background: rgba(46, 53, 100, 0.6);
        text-decoration: none;
        transition: all 0.2s ease-in-out;

        svg {
          width: 16px;
          height: 16px;
        }

        &:hover {
          background-color: #d4af37;
          color: #1b1f3b;

          svg path {
            fill: #1b1f3b;
          }
        }
      }
    }

    .newsletter-box {
      margin-top: 4px;

      .news-text {
        font-size: 14px;
        color: #f5ede4;
        margin-bottom: 12px;
      }

      .news-form {
        display: flex;
        align-items: center;
        background: #2e3564;
        border: 1px solid #e5dccf;
        border-radius: 30px;
        padding: 3px 3px 3px 16px;
        max-width: 320px;

        input {
          border: none;
          outline: none;
          background: transparent;
          font-size: 13px;
          color: #f5ede4;
          width: 100%;

          &::placeholder {
            color: #b8a98c;
          }
        }

        .submit-btn {
          background: linear-gradient(135deg, #c1440e 0%, #8a2e0a 100%);
          color: #ffffff;
          border-radius: 20px;
          padding: 6px 20px;
          font-size: 13px;
          font-weight: 600;
          text-transform: none;
          box-shadow: none;

          &:hover {
            background: linear-gradient(135deg, #8a2e0a 0%, #6e2205 100%);
          }
        }
      }
    }
  }

  .copyright-bar {
    background-color: #0f1226;
    border-top: 1px solid #2e3564;
    padding: 14px 0;
    margin-top: 45px;
    text-align: center;

    p {
      font-size: 13px;
      font-weight: 500;
      color: #b8a98c;
      margin: 0;
    }
  }
`;
