'use client';

import assest from '@/json/assest';
import { FooterWrap } from '@/styles/StyledComponents/FooterWrapper';
import { Box, Button, Container, Typography } from '@mui/material';
import { Apple, AtSign, Camera, Globe, Play, Share2, Video } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', route: '/' },
    { name: 'AskAstro Shop', route: '/shop' },
    { name: 'Articles and News', route: '/news' },
    { name: 'About US', route: '/about-us' },
    { name: 'Privacy Policy', route: '/privacy-policy' },
  ];

  return (
    <FooterWrap>
      <Container maxWidth='lg'>
        <Box className='ftr-wrapper'>
          {/* Left Column */}
          <Box className='ftr-col left-col'>
            <Link href='/' style={{ textDecoration: 'none' }} className='ftrLogo'>
              <Image src={assest.askToastro} width={180} height={32} alt='Divine11 Astro' priority />
              <Typography variant='caption'>Ask To Astro</Typography>
            </Link>

            <Typography className='address-text'>
              11910 Clyde Rapid Suite 210, Willyand,
              <br />
              Virginia, United States
            </Typography>

            <Typography className='section-title'>Contact Us</Typography>
            <Typography className='email-label'>Email</Typography>
            <Typography className='email-val'>Info@example.com</Typography>

            <Typography className='section-title'>Join Us</Typography>
            <Box className='btn-group'>
              <Button className='join-btn' component={Link} href='/guide'>
                Become A Guide
              </Button>
              <Button className='join-btn' component={Link} href='/seller'>
                Become A Seller
              </Button>
            </Box>
          </Box>

          {/* Middle Column */}
          <Box className='ftr-col mid-col'>
            <Typography className='section-title'>Links</Typography>
            <Box className='quick-links'>
              {quickLinks.map((item, index) => (
                <Link href={item.route} key={`ftr_link_${index}`}>
                  {item.name}
                </Link>
              ))}
            </Box>
          </Box>

          {/* Right Column */}
          <Box className='ftr-col right-col'>
            <Box className='store-buttons'>
              <Button component='a' href='#' className='app-btn'>
                <Play size={16} fill='currentColor' />
                <Box className='btn-text'>
                  <span className='small-text'>GET IT ON</span>
                  <span className='big-text'>Google Play</span>
                </Box>
              </Button>

              <Button component='a' href='#' className='app-btn'>
                <Apple size={16} fill='currentColor' />
                <Box className='btn-text'>
                  <span className='small-text'>Download on the</span>
                  <span className='big-text'>App Store</span>
                </Box>
              </Button>
            </Box>

            <Typography className='section-title'>Follow Us</Typography>
            <Box className='social-links'>
              <Link href='#' className='social-icon' aria-label='Instagram'>
                <Camera size={16} />
              </Link>
              <Link href='#' className='social-icon' aria-label='YouTube'>
                <Video size={16} />
              </Link>
              <Link href='#' className='social-icon' aria-label='Facebook'>
                <Globe size={16} />
              </Link>
              <Link href='#' className='social-icon' aria-label='LinkedIn'>
                <Share2 size={16} />
              </Link>
              <Link href='#' className='social-icon' aria-label='Twitter / X'>
                <AtSign size={16} />
              </Link>
            </Box>

            <Box className='newsletter-box'>
              <Typography className='section-title'>Newsletters</Typography>
              <Typography className='news-text'>Get Important News Regularly</Typography>
              <Box component='form' className='news-form' onSubmit={e => e.preventDefault()}>
                <input type='email' placeholder='Your email address' required />
                <Button type='submit' className='submit-btn'>
                  Submit
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Copyright Bar */}
      <Box className='copyright-bar'>
        <Typography>Copyright @2025 AskAstro</Typography>
      </Box>
    </FooterWrap>
  );
};

export default Footer;
