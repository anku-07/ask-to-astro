'use client';

import Box from '@mui/material/Box';
import React from 'react';
import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import { useAppSelector } from '@/hooks/redux/useAppSelector';
import useOnlineStatus from '@/hooks/utils/useDetectOnline';
import { RootState } from '@/redux-toolkit/store/store';

interface IWrapperProps {
  children: React.ReactNode;
  afterLoginProps?: boolean;
  // roleTypeUser?: UserRole;
}

const Wrapper = (props: IWrapperProps) => {
  const { children, afterLoginProps } = props;

  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const [open, setOpen] = React.useState(false);
  const handleClose = () => {
    setOpen(false);
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseChat = () => {
    setAnchorEl(null);
  };

  const openTw = Boolean(anchorEl);
  const openFromRedux = useAppSelector((state: RootState) => state.globalSlice.open);
  const id = openTw || openFromRedux ? 'simple-popover' : undefined;
  useOnlineStatus();

  return (
    <>
      <Header />

      <Box className='body_content'>{children}</Box>

      <Footer />
    </>
  );
};

export default Wrapper;
