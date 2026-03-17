import '@/styles/globals.css'
import {ThemeProvider, createTheme} from "@mui/material";
import Script from 'next/script'
import { datadogRum } from '@datadog/browser-rum'
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import {GoogleTagManager} from "@next/third-parties/google";
import { sendGTMEvent } from '@next/third-parties/google'
import * as React from "react";
import { SnackbarProvider } from 'notistack';
import dynamic from 'next/dynamic';
const SearchModal = dynamic(() => import('@/components/SearchModal'), { ssr: false });

const theme = createTheme({
  palette: {
    primary: {
      main: "#0c5394"
    },
    white: {
      main: "#ffffff",
      contrastText: "#0c5394"
    },
    text: {
        primary: '#2B333B'
    }
  },
  typography : {
    fontFamily : "-apple-system, objektiv-mk1, Roboto, sans-serif",
    h1 : {
      fontSize: '60px',
        color: '#161A1D',
      fontWeight: '400'
    },
    h2 : {
      fontSize: '30px',
    },
    h3 : {
      fontSize: '1.4rem',
    },
    navLink : {
      paddingRight:'1rem',
      fontFamily : "-apple-system, objektiv-mk1, Roboto, sans-serif",
    },
      blogNav : {
        color: '#ffffff'
          // paddingRight:'1rem',
          // fontFamily : "-apple-system, objektiv-mk1, Roboto, sans-serif",
      },
    textLink : {
      fontFamily: 'Roboto,Arial,sans-serif',
    },
    footerLink : {
      lineHeight: '40px',
      color: '#ffffff',
      fontFamily : "-apple-system, objektiv-mk1, Roboto, sans-serif",
    },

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

datadogRum.init({
  applicationId: '44cdda3f-9b72-4755-aa5a-d6426f7cdaed',
  clientToken: 'pub94e49eeb503986e9f0d4265ee7735bc1',
  site: 'datadoghq.com',
  service:'corporate-website',
  env: process.env.ENV || 'not-configured',
  // Specify a version number to identify the deployed version of your application in Datadog
  // version: '1.0.0',
  sessionSampleRate: 100,
  sessionReplaySampleRate: 100,
  trackUserInteractions: true,
  trackResources: true,
  trackLongTasks: true,
  defaultPrivacyLevel:'mask-user-input'
});

datadogRum.startSessionReplayRecording();

export default function App({ Component, pageProps }) {
  const router = useRouter(); // Initialize the router





  return (
      <>
        <Script id="theme-init" strategy="beforeInteractive">{`
          (function(){var p=new URLSearchParams(window.location.search).get('theme');if(p==='dark'||p==='light'){localStorage.setItem('theme',p);history.replaceState(null,'',window.location.pathname+window.location.hash);}var t=localStorage.getItem('theme');if(t==='dark')document.documentElement.classList.add('dark');})();
        `}</Script>
        <GoogleTagManager gtmId="GTM-K7TJWNM" />
        {/*<Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=AW-10967841404"/>*/}
        {/*<Script*/}
        {/*  id='google-analytics'*/}
        {/*  strategy="afterInteractive"*/}
        {/*  dangerouslySetInnerHTML={{*/}
        {/*    __html: `*/}
        {/*      window.dataLayer = window.dataLayer || [];*/}
        {/*      function gtag(){dataLayer.push(arguments);}*/}
        {/*      gtag('js', new Date());*/}
        {/*    */}
        {/*      gtag('config', 'AW-10967841404');*/}
        {/*    `,*/}
        {/*}}*/}
        {/*/>*/}

        <ThemeProvider theme={theme}>
          <SnackbarProvider
            maxSnack={3}
            autoHideDuration={3000}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
          >
            <SearchModal />
            <Component {...pageProps} />
          </SnackbarProvider>
        </ThemeProvider>
      </>
  )
}
