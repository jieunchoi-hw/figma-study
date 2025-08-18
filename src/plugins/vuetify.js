import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default createVuetify({
  display: {
    // xs:0, sm:768, md:1024 로 정의
    thresholds: {
      xs: 0,
      sm: 768, // Tablet 시작
      md: 1024, // Desktop 시작
      lg: 1440,
      xl: 1920,
    },
    mobileBreakpoint: 'sm', // < 768 을 모바일로 취급
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          //   primary: '#165ef0',
          //   background: '#f2f5fa',
          //   surface: '#ffffff',
        },
      },
    },
  },
})
