'use client';

import { PurchaseServiceWrapper } from '@/styles/StyledComponents/PurchaseServiceWrapper';
import InputFieldCommon from '@/ui/CommonInput/CommonInput';
import { Box, Button, Container, Grid, MenuItem, Typography } from '@mui/material';
import { MessageSquare, Percent, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import * as React from 'react';

const daysList = [
  { day: 'Sun', date: 16 },
  { day: 'Mon', date: 17 },
  { day: 'Tue', date: 18 },
  { day: 'Wed', date: 19 },
  { day: 'Thu', date: 20 },
  { day: 'Fri', date: 21 },
  { day: 'Sat', date: 22 },
];

const availableSlots = ['9:00-9:20 am', '9:30-9:50 am', '10:00-10:20 am'];
const defaultAvatar = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80';

const PurchaseServiceForm = () => {
  const [currentStep, setCurrentStep] = React.useState<1 | 2>(1);
  const [selectedDate, setSelectedDate] = React.useState(17);
  const [selectedSlot, setSelectedSlot] = React.useState('9:30-9:50 am');
  const [gender, setGender] = React.useState('');

  const [formData, setFormData] = React.useState({
    name: 'Raghav Sharma',
    dob: '10/01/1996',
    tob: '10:10 PM',
    company: 'SGV Softtech',
    pob: 'Jaipur',
    dor: '19/09/2016',
  });

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [photoUrl, setPhotoUrl] = React.useState<string>(defaultAvatar);
  const [hasCustomPhoto, setHasCustomPhoto] = React.useState(false);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
      setHasCustomPhoto(true);
    }
  };

  const handleRemovePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoUrl(defaultAvatar);
    setHasCustomPhoto(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <PurchaseServiceWrapper>
      <Container maxWidth='lg'>
        <Box className='purchase-card-container'>
          {/* Main Service Title */}
          <Typography variant='h1' className='service-main-heading'>
            Ask Anything
          </Typography>

          {currentStep === 1 ? (
            /* STEP 1: FORM & BOOKING SLOTS VIEW */
            <>
              {/* Summary Banner Box */}
              <Box className='summary-banner-box'>
                <Box className='channel-title'>
                  <MessageSquare size={22} />
                  <span>Chat</span>
                </Box>

                <Box className='price-chip'>₹500</Box>

                <Typography className='extension-text'>
                  Extension Charges <span>₹25/mins</span>
                </Typography>
              </Box>

              {/* Select Date Section */}
              <Typography className='section-sub-title'>Select Date</Typography>

              <Box className='date-selector-box'>
                <Typography className='month-year-label'>August 2026</Typography>

                <Box className='days-strip-row'>
                  {daysList.map((item) => {
                    const isActive = item.date === selectedDate;
                    return (
                      <Box
                        key={`day_${item.date}`}
                        className={`day-col ${isActive ? 'active' : ''}`}
                        onClick={() => setSelectedDate(item.date)}
                      >
                        <span className='day-name'>{item.day}</span>
                        <span className='day-num'>{item.date}</span>
                      </Box>
                    );
                  })}
                </Box>
              </Box>

              {/* Available Slots Section */}
              <Typography className='section-sub-title'>Available Slots</Typography>

              <Box className='slots-selector-box'>
                {availableSlots.map((slot) => {
                  const isActive = slot === selectedSlot;
                  return (
                    <Box
                      key={`slot_${slot}`}
                      className={`slot-chip ${isActive ? 'active' : ''}`}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      {slot}
                    </Box>
                  );
                })}
              </Box>

              {/* Cancellation Alert */}
              <Box className='cancellation-alert-box'>
                You can cancel/reschedule your appointment upto two hours before your booked slot. On cancellation the amount will be credited in your wallet.
              </Box>

              {/* Add Details Form */}
              <Typography className='section-sub-title' style={{ fontSize: '18px', marginBottom: '16px' }}>
                Add Details
              </Typography>

              <Box className='form-inputs-group'>
                {/* Row 1: Name */}
                <InputFieldCommon
                  placeholder='Name'
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  fullWidth
                />

                {/* Row 2: Date of Birth & Time of Birth */}
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InputFieldCommon
                      placeholder='Date of Birth'
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      fullWidth
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InputFieldCommon
                      placeholder='Time of Birth'
                      value={formData.tob}
                      onChange={(e) => setFormData({ ...formData, tob: e.target.value })}
                      fullWidth
                    />
                  </Grid>
                </Grid>

                {/* Row 3: Business/Company Name */}
                <InputFieldCommon
                  placeholder='Name of Business/Company'
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  fullWidth
                />

                {/* Row 4: Gender & Place of Birth */}
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InputFieldCommon
                      select
                      value={gender || 'Male'}
                      onChange={(e) => setGender(e.target.value)}
                      fullWidth
                    >
                      <MenuItem value='' disabled>
                        Gender
                      </MenuItem>
                      <MenuItem value='Male'>Male</MenuItem>
                      <MenuItem value='Female'>Female</MenuItem>
                      <MenuItem value='Other'>Other</MenuItem>
                    </InputFieldCommon>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InputFieldCommon
                      placeholder='Place of Birth'
                      value={formData.pob}
                      onChange={(e) => setFormData({ ...formData, pob: e.target.value })}
                      fullWidth
                    />
                  </Grid>
                </Grid>

                {/* Row 5: Date of Registration */}
                <InputFieldCommon
                  placeholder='Date of Registration'
                  value={formData.dor}
                  onChange={(e) => setFormData({ ...formData, dor: e.target.value })}
                  fullWidth
                />
              </Box>

              {/* Hidden File Input */}
              <input
                type='file'
                accept='image/*'
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />

              {/* Upload Photo Row */}
              <Box className='photo-upload-row'>
                <Image
                  src={photoUrl}
                  alt='User Avatar'
                  width={52}
                  height={52}
                  className='user-avatar-preview'
                  unoptimized
                />

                <Box className='upload-square-btn' onClick={handleUploadClick} style={{ cursor: 'pointer' }}>
                  <Plus size={20} />
                </Box>

                <Typography
                  className='upload-label'
                  onClick={handleUploadClick}
                  style={{ cursor: 'pointer' }}
                >
                  Upload Photo
                </Typography>

                {hasCustomPhoto && (
                  <Button className='remove-photo-btn' onClick={handleRemovePhoto}>
                    <Trash2 size={15} />
                    <span>Remove</span>
                  </Button>
                )}
              </Box>

              {/* Continue to Pay Action Button */}
              <Box className='action-btn-row'>
                <Button className='continue-pay-btn' onClick={() => setCurrentStep(2)}>
                  Continue to Pay
                </Button>
              </Box>
            </>
          ) : (
            /* STEP 2: CHECKOUT & PAYMENT SUMMARY VIEW */
            <>
              {/* Top Date & Time Slot Banner */}
              <Box className='step2-datetime-banner'>
                <span>Saturday, February 22nd 2025</span>
                <span className='banner-divider' />
                <span className='time-slot'>{selectedSlot}</span>
              </Box>

              {/* 2-Column Summary Grid */}
              <Grid container spacing={3}>
                {/* Left Column: User Booking Details Card */}
                <Grid size={{ xs: 12, md: 5.5 }}>
                  <Box className='step2-user-details-card'>
                    <Image
                      src={photoUrl}
                      alt={formData.name}
                      width={110}
                      height={110}
                      className='user-avatar-large'
                      unoptimized
                    />

                    <Typography className='user-name-title'>{formData.name}</Typography>

                    <Box className='user-kv-list'>
                      <Box className='kv-row'>
                        <span className='lbl'>Gender :</span>
                        <span className='val'>{gender || 'Male'}</span>
                      </Box>
                      <Box className='kv-row'>
                        <span className='lbl'>Date of Birth :</span>
                        <span className='val'>{formData.dob}</span>
                      </Box>
                      <Box className='kv-row'>
                        <span className='lbl'>Time of Birth :</span>
                        <span className='val'>{formData.tob}</span>
                      </Box>
                      <Box className='kv-row'>
                        <span className='lbl'>Place of Birth :</span>
                        <span className='val'>{formData.pob}</span>
                      </Box>
                      <Box className='kv-row'>
                        <span className='lbl'>Company/Business :</span>
                        <span className='val'>{formData.company}</span>
                      </Box>
                      <Box className='kv-row'>
                        <span className='lbl'>Date of Registion :</span>
                        <span className='val'>{formData.dor}</span>
                      </Box>
                    </Box>
                  </Box>
                </Grid>

                {/* Right Column: Coupons & Payment Calculation */}
                <Grid size={{ xs: 12, md: 6.5 }}>
                  <Box className='step2-checkout-card'>
                    {/* Apply Coupons Header Pill */}
                    <Box className='apply-coupons-pill'>
                      <span>Apply Coupons</span>
                      <Box className='percent-badge'>
                        <Percent size={14} />
                      </Box>
                    </Box>

                    {/* Coupon Ticket Box */}
                    <Box className='coupon-ticket-box'>
                      <Typography className='ticket-title'>Recurring Discount Coupon</Typography>
                      <Typography className='ticket-subtitle'>Vishal Singhal</Typography>
                      <Typography className='ticket-specialties'>Tarot, Astro, Numerology</Typography>
                      <Typography className='ticket-desc'>
                        Get 10 % off on next Consultation Validity 30 Days. Expiring in 5 Days
                      </Typography>

                      <Box className='ticket-footer'>
                        <span className='code-chip'>CODE : AD522DK</span>
                        <span className='tnc-link'>T&C</span>
                      </Box>
                    </Box>

                    <Typography className='savings-summary-line'>
                      Save : ₹50 &nbsp;&nbsp;|&nbsp;&nbsp; Pay : ₹450
                    </Typography>

                    {/* VIP Membership Banner */}
                    <Box className='vip-membership-banner'>
                      <Typography className='vip-title'>
                        Join VIP Membership for Exclusive Discounts & Premium Benefits!
                      </Typography>
                      <Typography className='vip-sub'>
                        Get 10% discount on every consultation.
                      </Typography>
                      <Button className='subscribe-btn'>Subscribe</Button>
                    </Box>

                    {/* Payment Breakdown Box */}
                    <Box className='payment-breakdown-box'>
                      <Box className='breakdown-row'>
                        <span className='lbl'>Amount</span>
                        <span className='val'>₹ 500</span>
                      </Box>

                      <Box className='breakdown-row'>
                        <span className='lbl'>Discount (10%)</span>
                        <span className='val'>₹ 50</span>
                      </Box>

                      <Typography className='coupon-applied-lbl'>Coupon applied</Typography>

                      <Box className='breakdown-row net-payable'>
                        <span className='lbl'>Net Charges Payable</span>
                        <span className='val'>₹ 450</span>
                      </Box>

                      <Typography className='wallet-deduct-note'>
                        Amount will be deducted from Wallet.
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>

              {/* Bottom Actions Area */}
              <Box className='step2-bottom-actions'>
                <Typography className='wallet-balance-txt'>
                  Wallet Balance ₹ 2500
                </Typography>

                <Button className='confirm-payment-btn' onClick={() => setCurrentStep(1)}>
                  Confirm Payment
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Container>
    </PurchaseServiceWrapper>
  );
};

export default PurchaseServiceForm;
