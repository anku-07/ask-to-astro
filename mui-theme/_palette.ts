// ** Type Imports
import { Palette } from '@mui/material';

export const defaultPalette = (mode: Palette['mode']): Palette => {
  // ** Vars
  const whiteColor = '#FFFFFF';
  const lightColor = '#8A2E0A';         // Primary dark variant
  const darkColor = '#1B1F3B';          // Deep indigo
  const darkPaperBgColor = '#2E3564';   // Secondary light variant surface
  const mainColor = mode === 'light' ? '#C1440E' : '#E9895F';
  const defaultBgColor = mode === 'light' ? '#FAF3E8' : '#1B1F3B';

  // Convert RGBA to Hex with opacity
  const hexWithOpacity = (hex: string, opacity: number) => {
    const alpha = Math.round(opacity * 255)
      .toString(16)
      .padStart(2, '0');

    return `${hex}${alpha}`;
  };

  return {
    customColors: {
      dark: darkColor,
      main: mainColor,
      light: lightColor,
      lightPaperBg: whiteColor,
      darkPaperBg: darkPaperBgColor,
      bodyBg: mode === 'light' ? '#FAF3E8' : '#1B1F3B',
      trackBg: mode === 'light' ? '#F5EDE4' : '#2E3564',
      avatarBg: mode === 'light' ? '#E9895F' : '#8A2E0A',
      tableHeaderBg: mode === 'light' ? '#FAF3E8' : '#2E3564',
      placeText: '#6B5D54',
      borderBtnColor: '#E5DCCF',
      softPrimary: '#FAF3E8',           // ivory
      inputBorder: '#E5DCCF',
      lightTxtColor: '#8A2E0A',
      sliderDot: '#D4AF37',            // gold accent
      textFieldBg: whiteColor,
      placeholderColorLight: '#B8A98C',
      lightText: '#B8A98C',
      greyText: '#6B5D54',
      lightBgYellow: '#FAF3E8',
      colorTextLight: '#6B5D54',
      borderLightColor: '#E5DCCF',
      darkTextColor: '#1A1A1A',
      lightGreyColor: '#FAF3E8',
      colorFCF6F2: '#FAF3E8',
      colorDADADA: '#E5DCCF',
      colorE9EFFE: '#F5EDE4',
      placeholderColor: '#B8A98C',
      darkTextColorBlack: '#1A1A1A',
      inputColor: '#8A2E0A',
      color6A6A6A: '#6B5D54',
      colorE7FFDD: '#FAF3E8',
      coloF1F1F1: '#FAF3E8',
      colo3E3E3E: '#8A2E0A',
      colorB9B9B9: '#E5DCCF',
      colorc29659: '#D4AF37',          // gold accent
      colorc2F2F2F: '#8A2E0A',
      colorcD9D9D9: '#E5DCCF',
      colorcA5763D: '#C1440E',         // primary Gerua
      colorFFFBF5: '#FAF3E8',
      color828282: '#6B5D54',
      color979797: '#B8A98C',
      colorE29547: '#D4AF37',          // gold accent
      color787676: '#6B5D54',
      color121212: '#1A1A1A',
      colorfdfdfd: whiteColor,
      colorF6F6F6: '#FAF3E8',
      color3C3C3B: '#8A2E0A',
      colorDD0000: '#EF4444',
      color1C1B1F: '#1A1A1A',
      colorC00000: '#DC2626',
      colorFFFAF4: '#FAF3E8',
      color303434: '#8A2E0A',
      color98A1A1: '#6B5D54',
      color24A731: '#22C55E',
      colorFF0000: '#EF4444',
      color6060FE: '#C1440E',          // primary Gerua
      black30: '#0000004D',
      colorC4C4C4: '#E5DCCF',
      colorD21313: '#EF4444',
      colorD3D3D3: '#E5DCCF',
      color1F1F1FA6: '#1A1A1AA6',
      color565872: '#6B5D54',
      color2E2E30: '#8A2E0A',
      color767676: '#6B5D54',
      colorFFE9C4: '#FAF3E8',
    },
    mode: mode,
    common: {
      black: '#1A1A1A',
      white: whiteColor,
    },
    primary: {
      light: '#E9895F',               // #E9895F — Gerua Light
      main: '#C1440E',                 // #C1440E — Gerua/Ochre Primary
      dark: '#8A2E0A',                 // #8A2E0A — Gerua Dark
      contrastText: whiteColor,
    },
    secondary: {
      light: '#2E3564',               // #2E3564 — Deep Indigo Light
      main: '#1B1F3B',                 // #1B1F3B — Deep Indigo
      dark: '#0F1226',                 // Deepest Indigo
      contrastText: whiteColor,
    },
    error: {
      light: '#FCA5A5',
      main: '#EF4444',
      dark: '#B91C1C',
      contrastText: whiteColor,
    },
    warning: {
      light: '#E6C65C',
      main: '#D4AF37',                 // #D4AF37 — Gold Accent
      dark: '#9A7D1C',
      contrastText: whiteColor,
    },
    info: {
      light: '#2E3564',
      main: '#1B1F3B',
      dark: '#0F1226',
      contrastText: whiteColor,
    },
    success: {
      light: '#86EFAC',
      main: '#22C55E',
      dark: '#15803D',
      contrastText: whiteColor,
    },
    grey: {
      50: '#FAF3E8',
      100: '#F5EDE4',
      200: '#E5DCCF',                  // border/divider color
      300: '#B8A98C',                  // muted text
      400: '#E9895F',
      500: '#C1440E',
      600: '#6B5D54',                  // secondary text
      700: '#8A2E0A',
      800: '#2E3564',
      900: '#1B1F3B',                  // deep indigo
      A100: '#F5EDE4',
      A200: '#E5DCCF',
      A400: '#E9895F',
      A700: '#8A2E0A',
    },
    text: {
      primary: mode === 'light' ? '#1A1A1A' : '#F5EDE4',
      secondary: mode === 'light' ? '#6B5D54' : '#B8A98C',
      disabled: mode === 'light' ? '#B8A98C' : '#6B5D54',
    },
    divider: '#E5DCCF',
    background: {
      paper: mode === 'light' ? whiteColor : '#2E3564',
      default: defaultBgColor,
    },
    action: {
      active: hexWithOpacity(mainColor, 0.54),
      hover: hexWithOpacity(mainColor, 0.04),
      selected: hexWithOpacity(mainColor, 0.06),
      selectedOpacity: 0.06,
      disabled: hexWithOpacity(mainColor, 0.26),
      disabledBackground: hexWithOpacity(mainColor, 0.12),
      focus: hexWithOpacity(mainColor, 0.12),
    },
  } as Palette;
};
