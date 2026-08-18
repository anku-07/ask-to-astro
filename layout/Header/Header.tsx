'use client';

import assest from '@/json/assest';
import { HeaderWrap } from '@/styles/StyledComponents/HeaderWrapper';
import { Button, Container, Stack } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { Apple, Menu, Play } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import * as React from 'react';

const validRole = ['User', 'Guide', 'Seller', 'Vastu'] as const;
export type UserRole = (typeof validRole)[number];

interface IHeaderProps {
  afterLogin?: boolean;
  roleType?: UserRole;
}

const drawerWidth = 240;

export default function Header({ roleType }: IHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [userRole, setUserRole] = React.useState<UserRole>('User');

  React.useEffect(() => {
    if (roleType && validRole.includes(roleType)) {
      setUserRole(roleType);
    } else {
      const role = localStorage.getItem('userRole');
      if (role && validRole.includes(role as UserRole)) {
        setUserRole(role as UserRole);
      }
    }
  }, [roleType]);

  const roleBasedNavItems: Record<UserRole, { name: string; route: string }[]> = {
    User: [
      { name: 'Home', route: '/' },
      { name: 'About US', route: '/about-us' },
      { name: 'AskAstro Shop', route: '/shop' },
      { name: 'Articles/News', route: '/news' },
      { name: 'Ask', route: '/ask' },
    ],
    Guide: [
      { name: 'Home', route: '/guide' },
      { name: 'About US', route: '/about-us' },
      { name: 'AskAstro Shop', route: '/shop' },
      { name: 'Articles/News', route: '/news' },
      { name: 'Ask', route: '/guide/ask' },
    ],
    Seller: [
      { name: 'Dashboard', route: '/seller/dashboard' },
      { name: 'Products', route: '/seller/products' },
      { name: 'Orders', route: '/seller/orders' },
    ],
    Vastu: [
      { name: 'Home', route: '/vastu' },
      { name: 'About US', route: '/about-us' },
      { name: 'AskAstro Shop', route: '/shop' },
      { name: 'Articles/News', route: '/news' },
    ],
  };

  const navItems = roleBasedNavItems[userRole] ?? roleBasedNavItems['User'];

  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <Typography variant='h6' sx={{ my: 2 }}>
        Divine11 Astro
      </Typography>
      <Divider />
      <List>
        {navItems.map((item, index) => (
          <ListItem disablePadding key={index}>
            <Link
              href={item.route}
              style={{ width: '100%', textDecoration: 'none', color: 'inherit' }}
            >
              <ListItemButton sx={{ textAlign: 'center' }}>
                <ListItemText primary={item.name} />
              </ListItemButton>
            </Link>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <HeaderWrap>
      <AppBar component='nav' position='static' elevation={0} className='headerContainer'>
        <Container maxWidth='lg'>
          <Toolbar>
            <IconButton
              color='inherit'
              aria-label='open drawer'
              edge='start'
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <Menu size={20} />
            </IconButton>
            <Link href='/' className='headerLogo'>
              <Image
                src={assest.askToastro}
                width={180}
                height={32}
                alt='Divine11 Astro'
                priority
              />
              <Typography variant='caption'>Ask To Astro</Typography>
            </Link>

            <Box sx={{ display: { xs: 'none', md: 'flex' } }} className='navbar'>
              {navItems.map((item, index) => {
                const isActive =
                  pathname === item.route || (item.route === '/' && pathname === '/');
                return (
                  <Link
                    href={item.route}
                    key={`_link_${item.route}_${index}`}
                    className={isActive ? 'active' : ''}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </Box>

            <Stack direction='row' alignItems='center' className='hdr_rgt'>
              {/* <Button component='a' href='#' className='app-btn'>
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
              </Button> */}

              <Button
                type='button'
                variant='contained'
                className='login-btn'
                onClick={() => router.push('/login')}
              >
                Login
              </Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
      <Box component='nav'>
        <Drawer
          variant='temporary'
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
    </HeaderWrap>
  );
}
