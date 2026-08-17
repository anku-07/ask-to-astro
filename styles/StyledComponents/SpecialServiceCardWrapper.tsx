'use client';
import { styled } from '@mui/material';
import Link from 'next/link';

export const SpecialServiceCardWrapper = styled(Link)`
  border-radius: 24px;
  padding: 40px 20px 0 20px;
  height: 260px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.35s ease-in-out;
  text-decoration: none;
  width: 100%;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 18px 36px rgba(0, 0, 0, 0.18);

    .card-arrow-btn {
      background-color: #FAF3E8;
      color: #C1440E;

      svg {
        transform: translateX(3px);
      }
    }

    .icon-wrapper {
      transform: scale(1.08);
    }
  }

  .icon-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    transition: transform 0.35s ease;

    svg {
      width: 76px;
      height: 76px;
    }
  }

  .card-bottom {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-bottom: 24px;

    .card-title {
      font-size: 22px;
      font-weight: 700;
      color: #FFFFFF;
      margin: 0;
      text-align: center;
      letter-spacing: -0.2px;
    }
  }

  .card-arrow-btn {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 44px;
    height: 44px;
    background-color: #FFFFFF;
    color: #1A1A1A;
    border-radius: 16px 0 24px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.25s ease;

    svg {
      transition: transform 0.25s ease;
    }
  }
`;
