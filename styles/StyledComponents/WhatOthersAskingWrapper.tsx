'use client';
import { Box, styled } from '@mui/material';

export const WhatOthersAskingWrapper = styled(Box)`
  background-color: #EFE1D6;
  padding: 80px 0;
  width: 100%;

  .zodiac-wheel-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 100%;
    max-width: 440px;
    margin: 0 auto;

    .zodiac-wheel-svg {
      width: 100%;
      height: auto;
      max-width: 400px;
      animation: spinWheel 80s linear infinite;
    }

    @keyframes spinWheel {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    .center-logo-emblem {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 140px;
      height: 140px;
      border-radius: 50%;
      background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 10px 30px rgba(212, 175, 55, 0.35);
      border: 4px solid #FFFFFF;

      .logo-txt {
        font-size: 64px;
        font-weight: 900;
        color: #FFFFFF;
        font-family: serif;
        line-height: 1;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }

  .asking-content {
    display: flex;
    flex-direction: column;
    gap: 16px;

    .section-title {
      font-size: 38px;
      font-weight: 700;
      color: #1A1A1A;
      margin-bottom: 8px;

      span.highlight {
        color: #C1440E;
      }
    }

    .questions-stack {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .see-all-btn {
      align-self: flex-start;
      margin-top: 12px;
      background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
      color: #FFFFFF;
      padding: 10px 32px;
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
`;
