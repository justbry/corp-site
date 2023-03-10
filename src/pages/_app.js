import '@/styles/globals.css'
import {ThemeProvider, createTheme} from "@mui/material";
import Script from 'next/script'


const theme = createTheme({
  palette: {
    primary: {
      main: "#0c5394"
    },
    white: {
      main: "#ffffff",
      contrastText: "#0c5394"
    }
  },
  typography : {
    h1 : {
      fontSize: '60px',
    },
    h2 : {
      fontSize: '30px',
    },
    h3 : {
      fontSize: '1.4rem'
    },
    navLink : {
      fontFamily: 'Roboto,Arial,sans-serif',
      paddingRight:'1rem',
    },
    textLink : {
      fontFamily: 'Roboto,Arial,sans-serif',
    },
    footerLink : {
      fontFamily: 'Roboto,Arial,sans-serif',
      lineHeight: '40px',
      color: '#ffffff'
    },
    text : {
      fontFamily: 'Roboto,Arial,sans-serif',
    }
  },
  // overrides: {
  //   MultiInputLabel: {
  //     root: {
  //       color: "white",
  //       "&$focused": {
  //         color: "red"
  //       }
  //     }
  //   }
  // }
});

export default function App({ Component, pageProps }) {
  return (
      <>
        <Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=AW-10967841404"/>
        <Script
          id='google-analytics'
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            
              gtag('config', 'AW-10967841404');
            `,
        }}
        />

        <ThemeProvider theme={theme}>
          <Component {...pageProps} />
        </ThemeProvider>
      </>
  )
}
