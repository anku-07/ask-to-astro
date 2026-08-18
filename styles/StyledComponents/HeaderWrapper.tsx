'use client';
import { dmSans } from '@/mui-theme/_muiTheme';
import { styled } from '@mui/material';
import Box from '@mui/material/Box';

export const HeaderWrap = styled(Box)`
  background-color: #faf3e8;
  border-bottom: 1px solid #e5dccf;
  width: 100%;

  .MuiToolbar-root {
    min-height: 64px;
    padding: 0;
    justify-content: space-between;
    align-items: center;
  }

  .headerLogo {
    display: flex;
    align-items: center;
    text-decoration: none;
    line-height: 1;

    img {
      object-fit: contain;
      max-width: 50px;
    }

    span {
      font-size: 20px;
      margin-left: 10px;
      font-weight: 700;
      color: ${({ theme }) => theme.palette.primary.main};
      font-family: ${dmSans.style.fontFamily};
    }
  }

  .navbar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 32px;

    a {
      font-weight: 500;
      font-size: 15px;
      color: #1a1a1a;
      position: relative;
      text-decoration: none;
      padding: 6px 0;
      transition: all 0.2s ease-in-out;

      &:hover {
        color: #c1440e;
      }

      &.active {
        color: #c1440e;
        font-weight: 600;

        &::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 50%;
          transform: translateX(-50%);
          width: 28px;
          height: 4px;
          background-color: #c1440e;
          border-radius: 4px;
        }
      }
    }
  }

  .hdr_rgt {
    display: flex;
    align-items: center;
    gap: 10px;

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
        box-shadow: 0 4px 12px rgba(193, 68, 14, 0.3);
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

    .login-btn {
      background: linear-gradient(135deg, #c1440e 0%, #8a2e0a 100%);
      color: #ffffff;
      border-radius: 8px;
      padding: 8px 22px;
      font-size: 15px;
      font-weight: 600;
      text-transform: none;
      box-shadow: none;
      height: 38px;
      min-width: 80px;

      &:hover {
        background: linear-gradient(135deg, #8a2e0a 0%, #6e2205 100%);
        box-shadow: 0 4px 12px rgba(193, 68, 14, 0.3);
      }
    }
  }

  .headerContainer {
    background-color: transparent !important;
    padding: 8px 0;
    box-shadow: none;
  }
`;
