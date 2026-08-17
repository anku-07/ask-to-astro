'use client';
import { styled } from '@mui/material';
import Box from '@mui/material/Box';

export const FooterWrap = styled(Box)`
  background-color: #1B1F3B;
  color: #F5EDE4;
  padding: 60px 0 0 0;
  width: 100%;
  border-top: 1px solid #2E3564;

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
      color: #D4AF37;
      margin-bottom: 12px;
      font-family: inherit;
    }

    .address-text {
      font-size: 14px;
      line-height: 1.5;
      color: #F5EDE4;
      margin: 16px 0 24px 0;
    }

    .email-label {
      font-size: 13px;
      color: #B8A98C;
      margin-bottom: 2px;
    }

    .email-val {
      font-size: 18px;
      font-weight: 600;
      color: #F5EDE4;
      margin-bottom: 24px;
    }

    .btn-group {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;

      .join-btn {
        border: 1.5px solid #D4AF37;
        color: #D4AF37;
        border-radius: 24px;
        padding: 6px 20px;
        font-size: 13px;
        font-weight: 500;
        text-transform: none;
        background-color: transparent;
        transition: all 0.2s ease-in-out;

        &:hover {
          background-color: #D4AF37;
          color: #1B1F3B;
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
        color: #F5EDE4;
        text-decoration: none;
        transition: color 0.2s ease-in-out;

        &:hover {
          color: #D4AF37;
        }
      }
    }

    .store-buttons {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;

      .app-btn {
        background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
        color: #FFFFFF;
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
          background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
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
        border: 1px solid #D4AF37;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #D4AF37;
        background: rgba(46, 53, 100, 0.6);
        text-decoration: none;
        transition: all 0.2s ease-in-out;

        svg {
          width: 16px;
          height: 16px;
        }

        &:hover {
          background-color: #D4AF37;
          color: #1B1F3B;

          svg path {
            fill: #1B1F3B;
          }
        }
      }
    }

    .newsletter-box {
      margin-top: 4px;

      .news-text {
        font-size: 14px;
        color: #F5EDE4;
        margin-bottom: 12px;
      }

      .news-form {
        display: flex;
        align-items: center;
        background: #2E3564;
        border: 1px solid #E5DCCF;
        border-radius: 30px;
        padding: 3px 3px 3px 16px;
        max-width: 320px;

        input {
          border: none;
          outline: none;
          background: transparent;
          font-size: 13px;
          color: #F5EDE4;
          width: 100%;

          &::placeholder {
            color: #B8A98C;
          }
        }

        .submit-btn {
          background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
          color: #FFFFFF;
          border-radius: 20px;
          padding: 6px 20px;
          font-size: 13px;
          font-weight: 600;
          text-transform: none;
          box-shadow: none;

          &:hover {
            background: linear-gradient(135deg, #8A2E0A 0%, #6E2205 100%);
          }
        }
      }
    }
  }

  .copyright-bar {
    background-color: #0F1226;
    border-top: 1px solid #2E3564;
    padding: 14px 0;
    margin-top: 45px;
    text-align: center;

    p {
      font-size: 13px;
      font-weight: 500;
      color: #B8A98C;
      margin: 0;
    }
  }
`;
