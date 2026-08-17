declare module '@mui/material/styles' {
  interface Palette {
    customColors: {
      dark: string;
      main: string;
      light: string;
      bodyBg: string;
      trackBg: string;
      avatarBg: string;
      darkPaperBg: string;
      lightPaperBg: string;
      tableHeaderBg: string;
      placeText: string;
      borderBtnColor?: string;
      softPrimary?: string;
      inputBorder?: string;
      lightTxtColor?: string;
      sliderDot?: string;
      textFieldBg?: string;
      placeholderColorLight?: string;
      lightText?: string;
      greyText?: string;
      lightBgYellow?: string;
      colorTextLight?: string;
      borderLightColor?: string;
      darkTextColor?: string;
      lightGreyColor?: string;
      colorFCF6F2?: string;
      colorDADADA?: string;
      colorE9EFFE?: string;
      placeholderColor?: string;
      darkTextColorBlack?: string;
      inputColor?: string;
      color6A6A6A?: string;
      colorE7FFDD?: string;
      coloF1F1F1?: string;
      colo3E3E3E?: string;
      colorB9B9B9?: string;
      colorc29659?: string;
      colorc2F2F2F?: string;
      colorcD9D9D9?: string;
      colorcA5763D?: string;
      colorFFFBF5?: string;
      color828282?: string;
      color979797?: string;
      colorE29547?: string;
      color787676?: string;
      color121212?: string;
      colorfdfdfd?: string;
      colorF6F6F6?: string;
      color3C3C3B?: string;
      colorDD0000?: string;
      color1C1B1F?: string;
      colorC00000?: string;
      colorFFFAF4?: string;
      color303434?: string;
      color98A1A1?: string;
      color24A731?: string;
      colorFF0000?: string;
      color6060FE?: string;
      black30?: string;
      colorC4C4C4?: string;
      colorD21313?: string;
      colorD3D3D3?: string;
      color1F1F1FA6?: string;
      color565872?: string;
      color2E2E30?: string;
      color767676?: string;
      colorFFE9C4?: string;
    };
  }
  interface PaletteOptions {
    customColors?: {
      dark?: string;
      main?: string;
      light?: string;
      bodyBg?: string;
      trackBg?: string;
      avatarBg?: string;
      darkPaperBg?: string;
      lightPaperBg?: string;
      tableHeaderBg?: string;
    };
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    tonal: true;
  }
}

declare module '@mui/material/ButtonGroup' {
  interface ButtonGroupPropsVariantOverrides {
    tonal: true;
  }
}

export {};
