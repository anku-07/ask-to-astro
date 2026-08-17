'use client';

import { AboutWrapper } from '@/styles/StyledComponents/AboutWrapper';
import { Box, Container, Typography } from '@mui/material';
import Image from 'next/image';
import * as React from 'react';

const felicitationImages = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
];

const certificateImages = [
  'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=400&q=80',
];

const AboutSection = () => {
  return (
    <AboutWrapper>
      <Container maxWidth='lg'>
        <Box className='about-card-box'>
          <Typography variant='h2' className='about-title'>
            About
          </Typography>

          <Box className='about-title-divider' />

          {/* Biography Subheading */}
          <Typography variant='h3' className='sub-heading'>
            Biography
          </Typography>

          <Typography className='biography-text'>
            Vishhal Singhaal, born in Jaipur, Rajasthan, is a renowned Vedic Astrologer, Tarot Master, and Vastu Consultant with over 20 years of experience. Raised in a traditional family steeped in ancient wisdom, Vishhal’s early life was marked by deep curiosity about planetary alignments and spiritual cosmic energies.
          </Typography>

          <Typography className='biography-text'>
            His professional journey began with intensive study of Prashna Shastra and KP Kundli remedies. Over two decades, he has guided thousands of individuals across India and globally, helping them resolve career bottlenecks, relationship challenges, and health remedies.
          </Typography>

          <Typography className='biography-text'>
            Known for his accurate predictions, empathetic consultation style, and practical gemstone remedies, Vishhal remains a trusted figure in modern Vedic Astrology, helping people navigate destiny with confidence.
          </Typography>

          {/* Key Value Details */}
          <Box className='key-value-list'>
            <Typography className='kv-item'>
              <strong>Education:</strong> Jyotish Ratna, Nadi Shiromani
            </Typography>
            <Typography className='kv-item'>
              <strong>Job:</strong> Astrology, Zodiac Signs, Planets & Vastu
            </Typography>
            <Typography className='kv-item'>
              <strong>Experience:</strong> 20 Years
            </Typography>
          </Box>

          {/* Felicitations Section */}
          <Typography variant='h3' className='sub-heading'>
            Felicitations
          </Typography>

          <Box className='gallery-row'>
            {felicitationImages.map((src, index) => (
              <Image
                key={`felicitation_${index}`}
                src={src}
                alt={`Felicitation ${index + 1}`}
                width={100}
                height={110}
                className='felicitation-thumb'
                unoptimized
              />
            ))}
          </Box>

          {/* Certificate Section */}
          <Typography variant='h3' className='sub-heading'>
            Certificate
          </Typography>

          <Box className='gallery-row'>
            {certificateImages.map((src, index) => (
              <Image
                key={`certificate_${index}`}
                src={src}
                alt={`Certificate ${index + 1}`}
                width={150}
                height={100}
                className='certificate-thumb'
                unoptimized
              />
            ))}
          </Box>
        </Box>
      </Container>
    </AboutWrapper>
  );
};

export default AboutSection;
