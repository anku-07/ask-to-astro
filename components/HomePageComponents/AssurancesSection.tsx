'use client';

import { AssurancesWrapper } from '@/styles/StyledComponents/AssurancesWrapper';
import { Box, Button, Container, Grid, Typography } from '@mui/material';
import { CreditCard, Lock, ShieldCheck, Wallet } from 'lucide-react';
import * as React from 'react';

const assurancesData = [
  {
    id: '1',
    label: 'Real Guides',
    Icon: ShieldCheck,
  },
  {
    id: '2',
    label: '100% Privacy',
    Icon: Lock,
  },
  {
    id: '3',
    label: 'Secure Payments',
    Icon: CreditCard,
  },
  {
    id: '4',
    label: 'Easy Refunds',
    Icon: Wallet,
  },
];

const AssurancesSection = () => {
  const [suggestion, setSuggestion] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (suggestion.trim()) {
      alert('Thank you for your suggestion!');
      setSuggestion('');
    }
  };

  return (
    <AssurancesWrapper>
      <Container maxWidth='lg'>
        <Grid container spacing={6} alignItems='center'>
          {/* Left Column - Assurances */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box className='assurances-content'>
              <Typography variant='h2' className='section-title'>
                AskAstro <span className='highlight'>Assurances</span>
              </Typography>

              <Box className='assurances-grid'>
                {assurancesData.map((item) => {
                  const IconComp = item.Icon;
                  return (
                    <Box className='assurance-item' key={`assurance_${item.id}`}>
                      <Box className='icon-circle'>
                        <IconComp size={32} />
                      </Box>
                      <Typography className='item-label'>{item.label}</Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </Grid>

          {/* Right Column - Suggestion Form Box */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box className='suggestion-box'>
              <Typography variant='h3' className='form-title'>
                Give us your suggestions!
              </Typography>

              <form onSubmit={handleSubmit}>
                <textarea
                  className='suggestion-textarea'
                  placeholder='Type here...'
                  value={suggestion}
                  onChange={(e) => setSuggestion(e.target.value)}
                  rows={4}
                />

                <Box className='submit-btn-wrap'>
                  <Button type='submit' className='submit-btn'>
                    Submit
                  </Button>
                </Box>
              </form>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </AssurancesWrapper>
  );
};

export default AssurancesSection;
