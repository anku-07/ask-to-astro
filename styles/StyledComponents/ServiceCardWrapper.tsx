'use client';
import { styled } from '@mui/material';
import Link from 'next/link';

export const ServiceCardWrapper = styled(Link)`
  background: #FFFFFF;
  border: 1.5px solid #E5DCCF;
  border-radius: 28px;
  padding: 32px 24px 28px 24px;
  height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  text-decoration: none;
  width: 100%;
  box-shadow: 0 6px 20px rgba(27, 31, 59, 0.05);

  /* Decorative gold accent glow ring */
  &::before {
    content: '';
    position: absolute;
    top: -50px;
    right: -50px;
    width: 130px;
    height: 130px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, rgba(255, 255, 255, 0) 70%);
    border-radius: 50%;
    pointer-events: none;
    transition: all 0.35s ease;
  }

  &:hover {
    transform: translateY(-8px);
    border-color: #C1440E;
    box-shadow: 0 20px 42px rgba(193, 68, 14, 0.16);

    &::before {
      transform: scale(1.5);
    }

    .icon-wrapper {
      transform: scale(1.08) rotate(3deg);
      border-color: #D4AF37;
      box-shadow: 0 10px 24px rgba(212, 175, 55, 0.25);
    }

    .card-action-btn {
      background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
      color: #FFFFFF;
      border-color: transparent;
      padding: 8px 22px;
      box-shadow: 0 6px 18px rgba(193, 68, 14, 0.35);

      svg {
        transform: translateX(4px);
      }
    }
  }

  .icon-wrapper {
    width: 88px;
    height: 88px;
    border-radius: 50%;
    background: #FAF3E8;
    border: 2px solid #E5DCCF;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.04);
    transition: all 0.35s ease;

    svg {
      width: 52px;
      height: 52px;
    }
  }

  .card-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;

    .card-title {
      font-size: 21px;
      font-weight: 700;
      color: #1A1A1A;
      margin: 0;
      letter-spacing: -0.2px;
    }

    .card-subtitle {
      font-size: 13px;
      font-weight: 500;
      color: #6B5D54;
      margin-top: 4px;
    }
  }

  .card-action-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #FAF3E8;
    color: #C1440E;
    border: 1px solid #E5DCCF;
    border-radius: 20px;
    padding: 7px 18px;
    font-size: 13px;
    font-weight: 600;
    transition: all 0.3s ease;

    svg {
      transition: transform 0.3s ease;
    }
  }
`;
