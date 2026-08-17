'use client';

import { BannerWrapper } from '@/styles/StyledComponents/BannerWrapper';
import { Box, Button, Container, Typography } from '@mui/material';
import { ArrowRight, Compass, ShieldCheck, Sparkles, Star, Users } from 'lucide-react';
import Link from 'next/link';

const Banner = () => {
  return (
    <BannerWrapper>
      <Container maxWidth='lg'>
        <Box className='banner-container'>
          {/* Left Text Content */}
          <Box className='banner-content'>
            <Box className='top-badge'>
              <Sparkles size={16} />
              <span>#1 Trusted Astrology Platform</span>
            </Box>

            <Typography variant='h1'>
              Unlock Your Destiny with <span className='highlight'>Expert Astrologers</span>
            </Typography>

            <Typography className='subtitle'>
              Get personalized horoscope predictions, birth chart readings, vastu guidance, and 24/7 live consultations with India's top Vedic astrologers.
            </Typography>

            <Box className='cta-group'>
              <Button
                component={Link}
                href='/ask'
                className='btn-primary'
              >
                Chat with Astrologer
                <ArrowRight size={18} />
              </Button>

              <Button
                component={Link}
                href='/shop'
                className='btn-secondary'
              >
                <Compass size={18} />
                Get Kundli / Shop
              </Button>
            </Box>

            <Box className='stats-row'>
              <Box className='stat-item'>
                <Box className='stat-icon'>
                  <Users size={18} />
                </Box>
                <Box className='stat-info'>
                  <Typography className='number'>500+</Typography>
                  <Typography className='label'>Verified Astrologers</Typography>
                </Box>
              </Box>

              <Box className='stat-item'>
                <Box className='stat-icon'>
                  <Star size={18} />
                </Box>
                <Box className='stat-info'>
                  <Typography className='number'>4.9 / 5</Typography>
                  <Typography className='label'>User Rating</Typography>
                </Box>
              </Box>

              <Box className='stat-item'>
                <Box className='stat-icon'>
                  <ShieldCheck size={18} />
                </Box>
                <Box className='stat-info'>
                  <Typography className='number'>100%</Typography>
                  <Typography className='label'>Private & Secure</Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Right Visual Card */}
          <Box className='banner-visual'>
            <Box className='hero-card'>
              {/* Floating Pills */}
              <Box className='floating-pill pill-1'>
                <Sparkles size={14} color='#8B7FD1' />
                <span>🔮 Love & Marriage Prediction</span>
              </Box>

              <Box className='floating-pill pill-2'>
                <Star size={14} color='#F59E0B' />
                <span>💼 Career & Finance Growth</span>
              </Box>

              {/* Animated Zodiac Wheel Graphic */}
              <Box className='zodiac-wheel-decor'>
                <svg className='wheel-svg' viewBox='0 0 100 100' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <circle cx='50' cy='50' r='45' stroke='#8B7FD1' strokeWidth='1' strokeDasharray='4 2' opacity='0.6' />
                  <circle cx='50' cy='50' r='36' stroke='#A8C0E8' strokeWidth='0.8' opacity='0.4' />
                  <circle cx='50' cy='50' r='26' stroke='#8B7FD1' strokeWidth='0.6' strokeDasharray='2 2' opacity='0.5' />
                  <path d='M50 5 L50 95 M5 50 L95 50 M18 18 L82 82 M18 82 L82 18' stroke='#8B7FD1' strokeWidth='0.5' opacity='0.3' />
                  <polygon points='50,15 58,42 85,50 58,58 50,85 42,58 15,50 42,42' fill='none' stroke='#A8C0E8' strokeWidth='0.8' opacity='0.7' />
                </svg>
                <Box className='wheel-overlay-text'>
                  <Typography className='badge-txt'>DAILY HOROSCOPE</Typography>
                  <Typography className='title-txt'>Divine Guidance</Typography>
                </Box>
              </Box>

              {/* Live Astrologer Preview Card */}
              <Box className='astrologer-card-inner'>
                <Box className='avatar-box'>
                  <span>AD</span>
                  <span className='online-dot' />
                </Box>
                <Box className='astro-details'>
                  <Typography className='astro-name'>Acharya Devraj</Typography>
                  <Typography className='astro-spec'>Vedic & Nadi Specialist</Typography>
                  <Box className='rating-bar'>
                    <Star size={14} />
                    <span>4.9 (2.4k+ Calls)</span>
                  </Box>
                </Box>
                <Button component={Link} href='/ask' className='connect-btn'>
                  Connect
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </BannerWrapper>
  );
};

export default Banner;
