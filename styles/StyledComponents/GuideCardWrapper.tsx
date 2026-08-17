'use client';
import { styled } from '@mui/material';
import Link from 'next/link';

export const GuideCardWrapper = styled(Link)`
  background-color: #FFFFFF;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.05);
  border: 1px solid #E5DCCF;
  transition: all 0.3s ease-in-out;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  width: 100%;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 32px rgba(193, 68, 14, 0.15);
    border-color: #C1440E;

    .guide-image img {
      transform: scale(1.05);
    }
  }

  .guide-image-wrap {
    position: relative;
    width: 100%;
    height: 220px;
    overflow: hidden;
    background-color: #FAF3E8;

    .guide-image {
      width: 100%;
      height: 100%;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top center;
        transition: transform 0.4s ease;
      }
    }

    .rating-badge {
      position: absolute;
      top: 12px;
      right: 12px;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(4px);
      padding: 3px 8px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 11px;
      font-weight: 700;
      color: #1A1A1A;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

      svg {
        fill: #D4AF37;
        color: #D4AF37;
      }
    }
  }

  .guide-info {
    padding: 16px 16px 18px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    flex: 1;
    justify-content: space-between;

    .guide-name {
      font-size: 17px;
      font-weight: 700;
      color: #1A1A1A;
      margin-bottom: 4px;
    }

    .guide-specialties {
      font-size: 13px;
      color: #6B5D54;
      margin-bottom: 14px;
      line-height: 1.4;
    }

    .guide-bottom-row {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 13px;
      border-top: 1px solid #FAF3E8;
      padding-top: 10px;

      .experience {
        font-weight: 700;
        color: #C1440E;
      }

      .location {
        font-weight: 500;
        color: #6B5D54;
      }
    }
  }
`;
