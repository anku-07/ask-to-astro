'use client';
import { styled } from '@mui/material';
import Link from 'next/link';

export const ServiceGridItemCardWrapper = styled(Link)`
  background: linear-gradient(135deg, #C1440E 0%, #8A2E0A 100%);
  border-radius: 24px;
  padding: 24px 16px;
  height: 190px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-decoration: none;
  position: relative;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(193, 68, 14, 0.2);
  transition: all 0.35s ease-in-out;
  cursor: pointer;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(circle at 10% 20%, rgba(212, 175, 55, 0.2) 0%, transparent 40%),
      radial-gradient(circle at 90% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 40%);
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 32px rgba(193, 68, 14, 0.35);

    .icon-wrapper {
      transform: scale(1.08);
    }
  }

  .icon-wrapper {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.35s ease;
    z-index: 2;

    svg {
      width: 72px;
      height: 72px;
    }
  }

  .service-card-title {
    font-size: 17px;
    font-weight: 700;
    color: #FFFFFF;
    text-align: center;
    line-height: 1.25;
    margin: 0;
    z-index: 2;
  }
`;
